import { NextRequest, NextResponse } from 'next/server';

const domain = process.env.MARELLO_STORE_DOMAIN;
const apiEndpoint = `${domain}/api`;
const saleschannel = process.env.MARELLO_SALES_CHANNEL;

export async function middleware(req: NextRequest) {
  const path = req.nextUrl.pathname;
  const marelloToken = req.cookies.get('marello_token')?.value;
  const customerAuth = req.cookies.get('customer_auth')?.value;
  const salesChannelDetails = req.cookies.get('sales_channel_details')?.value;
  const cart = req.cookies.get('cart')?.value;
  const response = NextResponse.next();
  const loginUrl = new URL('/login', req.url);

  // 🔹 Step 1: Fetch Marello Token if not available
  if (!marelloToken) {
    const response =
      path === '/'
        ? customerAuth
          ? NextResponse.redirect(new URL('/portal', req.url))
          : NextResponse.redirect(loginUrl)
        : customerAuth
          ? NextResponse.next()
          : NextResponse.redirect(loginUrl);
    if (!customerAuth) {
      response.cookies.set('redirectTo', req.nextUrl.pathname + req.nextUrl.search, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax'
      });
    }
    try {
      const tokenResponse = await fetch(`${domain}/oauth2-token`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          grant_type: 'client_credentials',
          client_id: process.env.MARELLO_STOREFRONT_CLIENT_ID,
          client_secret: process.env.MARELLO_STOREFRONT_CLIENT_SECRET
        })
      });

      if (!tokenResponse.ok) {
        return NextResponse.json({ error: 'Failed to fetch token' }, { status: 401 });
      }

      const { access_token, expires_in } = await tokenResponse.json();
      response.cookies.set('marello_token', access_token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        path: '/',
        maxAge: expires_in - 60
      });

      return response;
    } catch (error) {
      console.error('Error fetching Marello token:', error);
      return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
  }

  // 🔹 Step 2: Fetch Sales Channel Details if Missing
  if (!salesChannelDetails) {
    const response = NextResponse.next();
    try {
      const res = await fetch(
        `${apiEndpoint}/marellosaleschannels/${saleschannel}?fields[marellosaleschannels]=salesChannelId,currency,address,email,phone,name,localization,organization,portal_configuration&include=localization`,
        {
          method: 'GET',
          headers: {
            'Content-Type': 'application/vnd.api+json',
            Authorization: `Bearer ${marelloToken}`
          }
        }
      );

      if (!res.ok) {
        throw new Error('Failed to fetch sales channel details');
      }

      const data = await res.json();

      if (data.data) {
        const localization = data.included
          ? data.included.find(
              (item: any) =>
                item.type === 'localizations' &&
                item.id === data.data.relationships.localization.data.id
            )
          : null;

        response.cookies.set(
          'sales_channel_details',
          JSON.stringify({
            salesChannelId: data.data?.attributes?.salesChannelId,
            currency: data.data?.attributes?.currency,
            address: data.data?.attributes?.address,
            email: data.data?.attributes?.email,
            phone: data.data?.attributes?.phone,
            logo: data.data?.attributes?.portal_configuration?.layout?.default_logo,
            favicon: data.data?.attributes?.portal_configuration?.layout?.favicon,
            name:
              data.data?.attributes?.portal_configuration?.general?.portalName ||
              data.data?.attributes?.name,
            organization: data?.data?.relationships?.organization?.data?.id,
            localizationId: localization?.id ? localization.id : null,
            locale: localization?.attributes?.formattingCode
              ? localization.attributes.formattingCode
              : null
          }),
          {
            maxAge: 24 * 60 * 60,
            httpOnly: true,
            path: '/',
            secure: process.env.NODE_ENV === 'production'
          }
        );
      }
      return response;
    } catch (error) {
      console.error('Error fetching sales channel details:', error);
      return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
  }

  // 🔹 Step 3: Ensure customer is authenticated
  if (!customerAuth && path !== '/login' && path !== '/register') {
    const response = NextResponse.redirect(loginUrl);
    response.cookies.set('redirectTo', req.nextUrl.pathname + req.nextUrl.search, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax'
    });

    return response;
  }

  // 🔹 Step 4: Fetch or Create Cart if Missing
  if (customerAuth && !cart) {
    const response = NextResponse.redirect(new URL('/portal', req.url));
    const email = JSON.parse(customerAuth).emailLowercase;
    try {
      const res = await fetch(
        `${apiEndpoint}/marelloshoppinglists?filter[customer]=${email}&page[number]=1&page[size]=100&sort=id`,
        {
          method: 'GET',
          headers: {
            'Content-Type': 'application/vnd.api+json',
            Authorization: `Bearer ${marelloToken}`
          }
        }
      );

      if (!res.ok) {
        throw new Error('Failed to fetch carts for customer');
      }

      const data = await res.json();

      if (data.data?.length > 0) {
        const carts = (
          data.data as Array<{
            id: string;
            attributes: { label: string; current: boolean; totalQuantity: number };
          }>
        ).map((cart) => ({
          id: cart.id,
          label: cart.attributes.label,
          current: cart.attributes.current,
          totalQuantity: cart.attributes.totalQuantity || 0
        }));

        const currentCart = carts.find((cart) => cart.current) || carts[0];

        response.cookies.set(
          'cart',
          JSON.stringify({
            cartId: currentCart?.id,
            cartLabel: currentCart?.label,
            totalQuantity: currentCart?.totalQuantity
          }),
          { maxAge: 24 * 60 * 60, httpOnly: true }
        );

        return response;
      } else {
        const salesChannelData = JSON.parse(salesChannelDetails);

        // No cart exists, create a new one
        const createRes = await fetch(`${apiEndpoint}/marelloshoppinglists`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/vnd.api+json',
            Authorization: `Bearer ${marelloToken}`
          },
          body: JSON.stringify({
            data: {
              type: 'marelloshoppinglists',
              attributes: {
                currency: salesChannelData?.currency || 'EUR',
                current: 1,
                label: 'Shopping List'
              },
              relationships: {
                customer: { data: { type: 'marellocustomers', id: email } },
                salesChannel: { data: { type: 'marellosaleschannels', id: saleschannel } }
              }
            }
          })
        });

        if (!createRes.ok) {
          throw new Error('Failed to create cart for customer. ' + createRes.statusText);
        }

        const createCartRes = await createRes.json();
        const newCart = createCartRes.data;

        response.cookies.set(
          'cart',
          JSON.stringify({
            cartId: newCart.id,
            cartLabel: 'Shopping List',
            totalQuantity: 0
          }),
          { maxAge: 24 * 60 * 60, httpOnly: true }
        );

        return response;
      }
    } catch (error) {
      console.error('Error fetching or creating carts:', error);
      return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
  }

  // 🔹 Step 4: Redirect to Dashboard if Logged In and Cart Exists
  if (marelloToken && customerAuth && cart && !path.includes('/portal')) {
    return NextResponse.redirect(new URL('/portal', req.url));
  }

  return response;
}

// 🔹 Step 6: Middleware Matcher (Paths to Apply Middleware)
export const config = {
  matcher: [
    '/((?!_next/static|_next/image|__nextjs_original-stack-frame|favicon.ico|icon.ico|loading|api/*|images/|example-files/|.well-known/).*)'
  ]
};
