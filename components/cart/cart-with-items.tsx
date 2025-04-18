'use client';

import { useState, useEffect } from 'react';
import { CartItem } from 'lib/marello/types';
import CartItems from 'components/cart/cart-items';
import { PlaceOrder } from './place-order';
import LoadingDots from 'components/loading-dots';

export default function CartWithItems({
  cartId,
  cartItems: initialItems,
  addresses,
  discount
}: {
  cartId: string;
  cartItems: CartItem[];
  addresses: any[];
  discount: number;
}) {
  const [cartItems, setCartItems] = useState<CartItem[]>(initialItems);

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
          handleDeleteItem={handleDeleteItem}
          handleQuantityChange={handleQuantityChange}
          discount={discount}
        />
      ) : (
        <div className="text-lg">No items in cart.</div>
      )}

      <div className="relative col-start-2 flex">
        {addresses && addresses.length > 0 ? (
          <PlaceOrder items={cartItems} addresses={addresses} />
        ) : (
          <span>No addresses found</span>
        )}
      </div>
    </div>
  );
}
