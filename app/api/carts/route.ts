import { getCartsForCustomer } from 'lib/marello';
import { NextResponse } from 'next/server';

export async function GET() {
  const carts = await getCartsForCustomer();
  return NextResponse.json(carts);
}
