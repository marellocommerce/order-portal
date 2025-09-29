'use client';

import { useState, useEffect } from 'react';
import { CartItem } from 'lib/marello/types';
import CartItems from 'components/cart/cart-items';
import { PlaceOrder } from './place-order';
import LoadingDots from 'components/loading-dots';
import { useIntl } from 'react-intl';

export default function CartWithItems({
  cartId,
  cartItems: initialItems,
  currency,
  addresses,
  cartData
}: {
  cartId: string;
  cartItems: CartItem[];
  currency: string;
  addresses: any[];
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
  const [cartItems, setCartItems] = useState<CartItem[]>(initialItems);
  const intl = useIntl();
  const handleDeleteItem = (cartItemId: string) => {
    setCartItems((prev) => prev.filter((item) => item.id !== cartItemId));
  };

  const handleQuantityChange = (e: React.ChangeEvent<HTMLInputElement>, id: string) => {
    const value = Number(e.target.value);
    if (value === 0) return;

    setCartItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, attributes: { ...item.attributes, quantity: value } } : item
      )
    );
  };

  return (
    <div className="flex grid-cols-[3fr_1fr] flex-col gap-6 lg:grid">
      {cartItems.length > 0 ? (
        <CartItems
          items={cartItems}
          cartId={cartId}
          currency={currency}
          handleDeleteItem={handleDeleteItem}
          handleQuantityChange={handleQuantityChange}
        />
      ) : (
        <div className="text-lg">
          {intl.formatMessage({
            id: 'shoppingList.empty',
            defaultMessage: 'Your shoppinglist is empty'
          })}
        </div>
      )}

      <div className="relative col-start-2 flex">
        <PlaceOrder
          shoppingListId={cartId}
          itemCount={cartItems.length}
          addresses={addresses}
          cartData={cartData}
          currency={currency}
        />
      </div>
    </div>
  );
}
