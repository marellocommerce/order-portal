'use client';

import { useState } from 'react';
import { CartItem } from 'lib/marello/types';
import { DeleteItemButton } from 'components/cart/delete-item-button';
import { QuantityStepper } from 'components/product/quantity-stepper';
import Price from 'components/price';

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
      {items.map((item: CartItem) => {
        const image = item?.productData?.imagePath ? item.productData.imagePath : null;
        const prices = item?.productData?.prices;
        const unit = item?.productData?.inventoryItem?.productUnit?.attributes?.name;

        return (
          <div
            key={item.id}
            className="relative grid grid-cols-2 items-start gap-2 text-sm md:grid-cols-[3fr_0.75fr_0.75fr_160px_1fr_24px] md:gap-6 md:text-base"
          >
            <div className="col-span-2 grid grid-cols-[80px_1fr] gap-2 md:col-span-1">
              {image ? (
                <img
                  src={image}
                  alt={item.attributes.productName}
                  className="h-20 w-20 border-[0.5px] border-slate-500 object-contain"
                />
              ) : (
                <div className="h-20 w-20 rounded-md bg-gray-200" />
              )}
              <div>
                <span className="text-sm text-gray-400">{item.attributes.productSku}</span>
                <h3 className="">{item.attributes.productName}</h3>
              </div>
            </div>
            <div className="col-span-2 flex justify-between sm:col-span-1 sm:col-start-1 md:col-start-auto">
              <span className="font-medium md:hidden">Unit</span>
              {unit}
            </div>
            <div className="col-span-2 flex justify-between sm:col-span-1 sm:col-start-1 md:col-start-auto md:justify-end">
              <span className="font-medium md:hidden">Price</span>
              {prices && (
                <Price
                  amount={prices.defaultPrice.toFixed(2)}
                  currencyCode={'EUR'}
                  currencyCodeClassName="hidden @[275px]/label:inline"
                />
              )}
            </div>
            <div className="col-span-2 row-start-5 flex justify-center sm:col-span-1 sm:col-start-2 sm:row-span-3 sm:row-start-2 md:col-start-auto md:row-span-1 md:row-start-auto">
              <QuantityStepper
                handleChange={handleQuantityChange}
                id={item.id}
                value={item.attributes.quantity}
              />
            </div>
            <div className="col-span-2 flex justify-between font-medium sm:col-span-1 sm:col-start-1 md:col-start-auto md:justify-end">
              <span className="font-medium md:hidden">Total Price</span>
              {prices && (
                <Price
                  amount={(item.attributes.quantity * prices.defaultPrice).toFixed(2)}
                  currencyCode={'EUR'}
                  currencyCodeClassName="hidden @[275px]/label:inline"
                />
              )}
            </div>
            <div className="absolute right-0 top-0">
              <DeleteItemButton cartId={cartId} item={item} handleDeleteItem={handleDeleteItem} />
            </div>
          </div>
        );
      })}
    </>
  );
}
