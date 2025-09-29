import CartWithItems from './cart-with-items'; // can be normal or dynamic
import { getCartItems } from 'lib/marello';

export default async function CartItemsSection({
  cartId,
  currency,
  items,
  addresses,
  cartData
}: {
  cartId: string;
  currency: string;
  items: any[];
  addresses: any;
  cartData: {
    label: string;
    totalQuantity: number;
    totalItems: number;
    totals: {
      subtotal: string;
      grandTotal: string;
      tax: string;
      shippingCost: string;
    };
  };
}) {
  const cartItems = await getCartItems(items);

  return (
    <CartWithItems
      cartId={cartId}
      cartItems={cartItems}
      currency={currency}
      addresses={addresses}
      cartData={cartData}
    />
  );
}
