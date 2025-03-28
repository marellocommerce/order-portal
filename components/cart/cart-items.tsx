'use client';

import { useState } from 'react';
import { CartItem } from 'lib/marello/types';
import { DeleteItemButton } from 'components/cart/delete-item-button';
import { QuantityStepper } from 'components/product/quantity-stepper';

export default function CartItems({
  items,
  cartId,
  handleDeleteItem,
  handleQuantityChange
}: {
  items: CartItem[];
  cartId: string;
  handleDeleteItem: (cartItemId: string) => void;
  handleQuantityChange: (e: React.ChangeEvent<HTMLInputElement>, id: string) => void;
}) {
  return (
    <>
      {items.map((item: CartItem) => (
        <div key={item.id} className="grid grid-cols-[1fr_1fr_160px_24px] items-center gap-x-4">
          <div>
            <h3 className="">{item.attributes.productName}</h3>
          </div>
          <div>{item.attributes.productSku}</div>
          <div className="flex justify-center">
            <QuantityStepper
              handleChange={handleQuantityChange}
              id={item.id}
              value={item.attributes.quantity}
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
