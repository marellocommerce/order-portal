'use client';

import { useState } from 'react';
import { CartItem } from 'lib/marello/types';
import { DeleteItemButton } from 'components/cart/delete-item-button';
import CartItems from 'components/cart/cart-items';
import { PlaceOrder } from './place-order';

export default function Cart({
  items,
  cartId,
  addresses
}: {
  items: CartItem[];
  cartId: string;
  addresses: any;
}) {
  if (!items) {
    return <div className="text-lg">No items in cart.</div>;
  }

  const [cartItems, setCartItems] = useState(items);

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
        <div className="flex flex-col gap-y-4 md:gap-y-2 lg:p-4">
          <div className="mb-2 hidden grid-cols-[3fr_0.75fr_0.75fr_160px_1fr_24px] gap-x-6 font-thin md:grid">
            <div>
              <span className="font-medium">Item</span>
            </div>
            <div>
              <span className="font-medium">Unit</span>
            </div>
            <div className="text-right">
              <span className="font-medium">Price</span>
            </div>
            <div className="flex justify-center">
              <span className="font-medium">Quantity</span>
            </div>
            <div className="text-right">
              <span className="font-medium">Total Price</span>
            </div>
          </div>
          <CartItems
            items={cartItems}
            cartId={cartId}
            handleDeleteItem={handleDeleteItem}
            handleQuantityChange={handleQuantityChange}
          />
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
