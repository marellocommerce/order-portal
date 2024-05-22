import { NextResponse, NextRequest } from 'next/server';
import { ResponseCookies, RequestCookies } from 'next/dist/server/web/spec-extension/cookies';

/**
 * Copy cookies from the Set-Cookie header of the response to the Cookie header of the request,
 * so that it will appear to SSR/RSC as if the user already has the new cookies.
 */
function applySetCookie(req: NextRequest, res: NextResponse): void {
  // parse the outgoing Set-Cookie header
  const setCookies = new ResponseCookies(res.headers);
  // Build a new Cookie header for the request by adding the setCookies
  const newReqHeaders = new Headers(req.headers);
  const newReqCookies = new RequestCookies(newReqHeaders);
  setCookies.getAll().forEach((cookie) => newReqCookies.set(cookie));
  // set “request header overrides” on the outgoing response
  NextResponse.next({
    request: { headers: newReqHeaders }
  }).headers.forEach((value, key) => {
    if (key === 'x-middleware-override-headers' || key.startsWith('x-middleware-request-')) {
      res.headers.set(key, value);
    }
  });
}

export function middleware(req: NextRequest) {
  if (req.cookies.get('marello_token')?.value) {
    if (!req.cookies.get('user_id')) {
      return NextResponse.redirect(new URL('/login', req.url));
    } else {
      return NextResponse.next();
    }
  } else {
    const response = NextResponse.next();

    console.log('The return of the middleware');
    const requestBody = {
      grant_type: 'client_credentials',
      client_id: process.env.MARELLO_STOREFRONT_CLIENT_ID,
      client_secret: process.env.MARELLO_STOREFRONT_CLIENT_SECRET
    };

    const fetchTokenPromise = new Promise((resolve, reject) => {
      fetch(`${process.env.MARELLO_STORE_DOMAIN}/oauth2-token`, {
        method: 'POST',
        body: JSON.stringify(requestBody),
        headers: {
          'Content-Type': 'application/json'
        }
      })
        .then((res) => {
          if (!res.ok) {
            throw new Error('Failed to fetch token');
          }
          return res.json();
        })
        .then((data) => resolve(data))
        .catch((error) => reject(error));
    });

    return fetchTokenPromise
      .then((data) => {
        const token = data.access_token;
        const expiresIn = data.expires_in;

        response.cookies.set('marello_token', token, {
          maxAge: expiresIn - 300,
          httpOnly: true,
          path: '/',
          secure: process.env.NODE_ENV === 'production'
        });
        applySetCookie(req, response);

        return response;
      })
      .catch((error) => {
        console.error('Error fetching token:', error);
        // Handle error appropriately
        return new Response('Internal Server Error', { status: 500 });
      });
  }
}
