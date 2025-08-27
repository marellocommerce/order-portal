import { getCustomerCollections } from 'lib/marello';
import { NextResponse } from 'next/server';

export async function GET() {
  const collections = await getCustomerCollections();
  return NextResponse.json(collections);
}
