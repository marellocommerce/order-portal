import { Suspense } from 'react';
import CartWithItems from './cart-with-items'; // can be normal or dynamic
import { getCartItems } from 'lib/marello';

export default async function CartItemsSection({
  cartId,
  items,
  addresses
}: {
  cartId: string;
  items: any[];
  addresses: any;
}) {
  const cartItems = await getCartItems(items);

  return <CartWithItems cartId={cartId} cartItems={cartItems} addresses={addresses} />;
}
