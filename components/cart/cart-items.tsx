'use client';

import { useState } from 'react';
import { CartItem } from 'lib/marello/types';
import { DeleteItemButton } from 'components/cart/delete-item-button';

export default function CartItems({ items, cartId }: { items: CartItem[]; cartId: string }) {
  const [cartItems, setCartItems] = useState(items);

  async function handleDeleteItem(cartItemId: string) {
    const updatedItems = cartItems.filter((item: CartItem) => item.id !== cartItemId);
    setCartItems(updatedItems);
  }

  return (
    <>
      {cartItems.map((item: CartItem) => (
        <div key={item.id} className="grid grid-cols-[3fr_1fr_1fr] gap-x-4">
          <div>
            <h3 className="text-lg font-medium">{item.attributes.productName}</h3>
            <p>{item.attributes.productSku}</p>
          </div>
          <div>
            <input
              className="input"
              type="number"
              min="1"
              defaultValue={item.attributes.quantity}
            />
          </div>
          <div>
            <DeleteItemButton cartId={cartId} item={item} handleDeleteItem={handleDeleteItem} />
          </div>
        </div>
      ))}
    </>
  );
}
