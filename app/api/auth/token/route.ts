import { NextRequest, NextResponse } from 'next/server';
import { cookies } from 'next/headers';

export async function POST(req: NextRequest) {
  try {
    // const body = await req.json();

    // Fetch token from external authentication API
    const tokenResponse = await fetch(`${process.env.MARELLO_STORE_DOMAIN}/oauth2-token`, {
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

    // Create response object
    const response = NextResponse.json({ access_token, expires_in });

    // Set token as a **secure, HTTP-only cookie**
    response.cookies.set('marello_token', access_token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production', // Only secure in production
      path: '/',
      maxAge: expires_in - 60 // Expire slightly before actual expiration
    });

    return response;
  } catch (error) {
    console.error('Error fetching auth token:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
