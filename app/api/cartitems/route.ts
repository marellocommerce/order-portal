import { getCartItems } from 'lib/marello';
import { NextResponse, NextRequest } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const items = body.items;
    if (!Array.isArray(items)) {
      return NextResponse.json({ error: 'Invalid items array' }, { status: 400 });
    }

    const cartItems = await getCartItems(items);

    return NextResponse.json(cartItems, { status: 200 });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to process items' }, { status: 500 });
  }
}
