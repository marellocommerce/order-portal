import { NextRequest, NextResponse } from 'next/server';

const domain = process.env.MARELLO_STORE_DOMAIN;
const apiEndpoint = `${domain}/api`;
const saleschannel = process.env.MARELLO_SALES_CHANNEL;

export function middleware(req: NextRequest) {
  const path = req.nextUrl.pathname;
  const marelloToken = req.cookies.get('marello_token')?.value;
  const customerAuth = req.cookies.get('customer_auth')?.value;
  const salesChannelDetails = req.cookies.get('sales_channel_details')?.value;

  if (!marelloToken) {
    // Redirect to the loading page if no token
    if (path !== '/loading') {
      return NextResponse.redirect(new URL('/loading', req.url));
    }

    return NextResponse.next();
  }

  // Ensure customer authentication if required
  if (!customerAuth && path !== '/login') {
    return NextResponse.redirect(new URL('/login', req.url));
  }

  if (marelloToken && customerAuth && path === '/') {
    return NextResponse.redirect(new URL('/dashboard', req.url));
  }

  const response = NextResponse.next();

  // Fetch sales channel details if missing
  if (!salesChannelDetails) {
    return fetch(`${apiEndpoint}/marellosaleschannels/${saleschannel}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/vnd.api+json',
        Authorization: `Bearer ${marelloToken}`
      }
    })
      .then((res) => {
        if (!res.ok) {
          throw new Error('Failed to fetch sales channel details');
        }
        return res.json();
      })
      .then((data) => {
        if (data.data) {
          response.cookies.set('sales_channel_details', JSON.stringify(data.data?.attributes), {
            maxAge: 24 * 60 * 60,
            httpOnly: true,
            path: '/',
            secure: process.env.NODE_ENV === 'production'
          });
        }
        return response;
      })
      .catch((error) => {
        console.error('Error fetching sales channel details:', error);
        return new Response('Internal Server Error', { status: 500 });
      });
  }

  return response;
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|__nextjs_original-stack-frame|favicon.ico|loading|api/auth/token|images/).*)'
  ]
};
