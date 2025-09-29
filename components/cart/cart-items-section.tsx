import CartWithItems from './cart-with-items'; // can be normal or dynamic
import { getCartItems } from 'lib/marello';

export default async function CartItemsSection({
  cartId,
  items,
  addresses,
  cartData
}: {
  cartId: string;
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
      addresses={addresses}
      cartData={cartData}
    />
  );
}
