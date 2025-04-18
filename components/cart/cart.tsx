'use client';

import { useState, useEffect } from 'react';
import { CartItem } from 'lib/marello/types';
import CartItems from 'components/cart/cart-items';
import { PlaceOrder } from './place-order';
import LoadingDots from 'components/loading-dots';

export default function Cart({
  cartId,
  addresses,
  items
}: {
  cartId: string;
  addresses: any;
  items: CartItem[];
}) {
  if (!items) {
    return <div className="text-lg">No items in cart.</div>;
  }
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isFetchingItems, setIsFetchingItems] = useState<Boolean>(false);

  useEffect(() => {
    setIsFetchingItems(true);
    async function fetchCarts() {
      const res = await fetch('/api/cartitems', {
        method: 'POST', // or 'PUT', depending on your backend
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ items }) // wrap in an object if backend expects it
      });

      const data = await res.json();

      setCartItems(data);
    }

    fetchCarts().then(() => {
      setIsFetchingItems(false);
    });
  }, []);

  async function handleDeleteItem(cartItemId: string) {
    const updatedItems = cartItems.filter((item: CartItem) => item.id !== cartItemId);
    setCartItems(updatedItems);
  }

  const handleQuantityChange = (e: React.ChangeEvent<HTMLInputElement>, id: string) => {
    const value = Number(e.target.value);

    if (value === 0) {
      return;
    }

    const updatedItems = cartItems.map((item: CartItem) => {
      if (item.id === id) {
        return {
          ...item,
          attributes: {
            ...item.attributes,
            quantity: value
          }
        };
      }
      return item;
    });

    setCartItems(updatedItems);
  };

  return (
    <div className="flex grid-cols-[3fr_1fr] flex-col gap-6 lg:grid">
      {cartItems && cartItems.length > 0 ? (
        <CartItems
          items={cartItems}
          cartId={cartId}
          handleDeleteItem={handleDeleteItem}
          handleQuantityChange={handleQuantityChange}
        />
      ) : isFetchingItems ? (
        <div className="flex h-full items-center justify-center transition-opacity">
          Loading items
          <LoadingDots className="h-2 w-2 bg-black dark:bg-white" />
        </div>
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
