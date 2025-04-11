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
    <div className="grid grid-cols-[2fr_1fr] gap-x-8">
      {cartItems && cartItems.length > 0 ? (
        <div className="flex flex-col gap-y-2">
          <div className="mb-2 grid grid-cols-[1fr_1fr_160px_24px] gap-x-4 font-thin">
            <div>
              <span className="font-medium">Item</span>
            </div>
            <div>
              <span className="font-medium">SKU</span>
            </div>
            <div className="flex justify-center">
              <span className="font-medium">Quantity</span>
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

      <div className="col-start-2 flex rounded-lg bg-slate-100 p-4">
        {addresses && addresses.length > 0 ? (
          <PlaceOrder items={cartItems} addresses={addresses} />
        ) : (
          <span>No addresses found</span>
        )}
      </div>
    </div>
  );
}
