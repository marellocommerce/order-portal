import { Suspense } from 'react';
import CartWithItems from './cart-with-items'; // can be normal or dynamic
import { getCartItems, getCustomerData } from 'lib/marello';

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
  const customerData = await getCustomerData();
  const discountPercentage = customerData ? JSON.parse(customerData).discountPercentage : 0;

  return (
    <CartWithItems
      cartId={cartId}
      cartItems={cartItems}
      addresses={addresses}
      discount={discountPercentage}
    />
  );
}
