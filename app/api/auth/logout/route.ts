import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';

export async function POST() {
  const response = NextResponse.json({ success: true });

  // Remove the 'customer_auth' cookie by setting maxAge to 0
  response.cookies.set('customer_auth', '', {
    path: '/',
    maxAge: 0 // Expires immediately
  });

  // Remove the 'cartId' cookie by setting maxAge to 0
  response.cookies.set('cart', '', {
    path: '/',
    maxAge: 0 // Expires immediately
  });

  // Remove the 'cartId' cookie by setting maxAge to 0
  response.cookies.set('sales_channel_details', '', {
    path: '/',
    maxAge: 0 // Expires immediately
  });

  return response;
}
