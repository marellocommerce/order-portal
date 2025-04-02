import { NextRequest, NextResponse } from 'next/server';
import { getCartsForCustomer } from 'lib/marello';

const domain = process.env.MARELLO_STORE_DOMAIN;
const apiEndpoint = `${domain}/api`;
const saleschannel = process.env.MARELLO_SALES_CHANNEL;

export function middleware(req: NextRequest) {
  const path = req.nextUrl.pathname;
  const marelloToken = req.cookies.get('marello_token')?.value;
  const customerAuth = req.cookies.get('customer_auth')?.value;
  const salesChannelDetails = req.cookies.get('sales_channel_details')?.value;
  const cart = req.cookies.get('cart')?.value;

  const response = NextResponse.next();

  if (!marelloToken) {
    // Redirect to the loading page if no token
    // if (path !== '/loading') {
    //   return NextResponse.redirect(new URL('/loading', req.url));
    // }

    return fetch(`${process.env.MARELLO_STORE_DOMAIN}/oauth2-token`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        grant_type: 'client_credentials',
        client_id: process.env.MARELLO_STOREFRONT_CLIENT_ID,
        client_secret: process.env.MARELLO_STOREFRONT_CLIENT_SECRET
      })
    }).then(async (tokenResponse) => {
      if (!tokenResponse.ok) {
        return NextResponse.json({ error: 'Failed to fetch token' }, { status: 401 });
      }

      const { access_token, expires_in } = await tokenResponse.json();

      // Set token as a **secure, HTTP-only cookie**
      response.cookies.set('marello_token', access_token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production', // Only secure in production
        path: '/',
        maxAge: expires_in - 60 // Expire slightly before actual expiration
      });
      return response;
    });
  }

  // Ensure customer authentication if required
  if (!customerAuth && path !== '/login') {
    return NextResponse.redirect(new URL('/login', req.url));
  }

  if (customerAuth && !cart) {
    const email = customerAuth ? JSON.parse(customerAuth).emailLowercase : '';

    return fetch(
      `${apiEndpoint}/marelloshoppinglists?filter[customer]=${email}&page[number]=1&page[size]=100&sort=id`,
      {
        method: 'GET',
        headers: {
          'Content-Type': 'application/vnd.api+json',
          Authorization: `Bearer ${marelloToken}`
        }
      }
    )
      .then((res) => {
        if (!res.ok) {
          throw new Error('Failed to fetch carts for customer');
        }
        return res.json();
      })
      .then((data) => {
        if (data.data && data.data.length > 0) {
          let cartId = '';
          let cartLabel = '';
          let carts = [];

          for (const cart of data.data) {
            carts.push({
              id: cart.id,
              label: cart.attributes.label,
              current: cart.attributes.current
            });
            if (cart.attributes.current === true) {
              cartId = cart.id;
              cartLabel = cart.attributes.label;
            }
          }

          response.cookies.set('cart', JSON.stringify({ cartId, cartLabel, carts }), {
            maxAge: 24 * 60 * 60,
            httpOnly: true
          });

          return response;
        } else {
          return fetch(`${apiEndpoint}/marelloshoppinglists`, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/vnd.api+json',
              Authorization: `Bearer ${marelloToken}`
            },
            body: JSON.stringify({
              data: {
                type: 'marelloshoppinglists',
                attributes: {
                  current: 1,
                  label: 'Shopping List'
                },
                relationships: {
                  customer: {
                    data: {
                      type: 'marellocustomers',
                      id: email
                    }
                  }
                }
              }
            })
          })
            .then((res) => {
              if (!res.ok) {
                throw new Error('Failed to create cart for customer. ' + res.statusText);
              }
              return res.json();
            })
            .then((createCartRes) => {
              if (createCartRes.data) {
                response.cookies.set(
                  'cart',
                  JSON.stringify({
                    cartId: createCartRes.data.id,
                    cartLabel: 'Shopping List',
                    carts: [
                      {
                        id: createCartRes.data.id,
                        label: 'Shopping List',
                        current: true
                      }
                    ]
                  }),
                  {
                    maxAge: 24 * 60 * 60,
                    httpOnly: true
                  }
                );
              }
              return response;
            });
        }
      })
      .catch((error) => {
        console.error('Error fetching carts for customer:', error);
        return new Response('Internal Server Error', { status: 500 });
      });
  }

  if (marelloToken && customerAuth && cart && path === '/') {
    return NextResponse.redirect(new URL('/dashboard', req.url));
  }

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
