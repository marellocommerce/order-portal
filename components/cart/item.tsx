'use client';

import { useState } from 'react';
import type { CartItem } from 'lib/marello/types';
import { DeleteItemButton } from 'components/cart/delete-item-button';
import { QuantityStepper } from 'components/product/quantity-stepper';
import { QuantityConfirm } from 'components/cart/quantity-confirm';
import { ChevronDownIcon } from 'lucide-react';
import Price from 'components/price';
import Link from 'next/link';
import { useIntl } from 'react-intl';

export default function Item({
  item,
  cartId,
  discount,
  handleDeleteItem,
  handleQuantityChange
}: {
  item: CartItem;
  cartId: string;
  discount: number;
  handleDeleteItem: (cartItemId: string) => void;
  handleQuantityChange: (e: React.ChangeEvent<HTMLInputElement>, id: string) => void;
}) {
  const [showAdditionalAttributes, setShowAdditionalAttributes] = useState(false);
  const image =
    item?.productData?.image && item.productData.image.media_url
      ? item.productData.image.media_url
      : null;
  const prices = item?.productData?.prices;
  const unit = item?.productData?.inventoryData?.productUnit;
  const variantAttributes = item?.productData?.variantAttributes;
  const intl = useIntl();

  return (
    <div className="relative grid grid-cols-[64px_1fr] items-start gap-2 border-slate-500 pb-4 text-sm font-light md:grid-cols-[3fr_1.5fr_200px_1fr_24px] md:gap-6 md:border-none md:pb-0 md:text-base [&:not(:last-child)]:border-b">
      <div className="col-span-2 grid grid-cols-[64px_1fr] gap-2 md:col-span-1 md:grid-cols-[80px_1fr]">
        <Link href={`/portal/product/${item?.attributes?.productSku}`}>
          {image ? (
            <img
              src={image}
              alt={item?.attributes?.productName}
              className="h-16 w-16 border-[0.5px] border-slate-500 object-contain md:h-20 md:w-20"
            />
          ) : (
            <div className="h-16 w-16 rounded-md bg-gray-200 md:h-20 md:w-20" />
          )}
        </Link>
        <div className="flex flex-col pr-10 md:pr-0">
          <Link href={`/portal/product/${item?.attributes?.productSku}`}>
            <h3 className="md:mt-1">{item?.attributes?.productName}</h3>
          </Link>
          <span className="text-sm">{item?.attributes?.productSku}</span>
          {variantAttributes && variantAttributes.length > 0 ? (
            <>
              <div>
                <div className={showAdditionalAttributes ? 'flex flex-col' : 'hidden'}>
                  {variantAttributes.map((attribute: any) => {
                    return (
                      <div key={attribute?.name} className="text-sm">
                        {attribute?.name}: {attribute?.value}
                      </div>
                    );
                  })}
                </div>
              </div>
              <button
                className="flex items-center text-sm text-blue-500"
                type="button"
                onClick={() => setShowAdditionalAttributes(!showAdditionalAttributes)}
              >
                {showAdditionalAttributes
                  ? intl.formatMessage({
                      id: 'shoppingList.item.hideDetails',
                      defaultMessage: 'Hide details'
                    })
                  : intl.formatMessage({
                      id: 'shoppingList.item.showDetails',
                      defaultMessage: 'Show details'
                    })}
                <ChevronDownIcon
                  className={`ml-1 h-4 w-4 transition-all ${showAdditionalAttributes ? '-rotate-180' : ''}`}
                />
              </button>
            </>
          ) : null}
        </div>
      </div>
      <div className="col-span-1 col-start-2 flex justify-between sm:col-span-1 sm:col-start-1 md:col-start-auto md:justify-end md:leading-8">
        {prices ? (
          <span className="flex items-center gap-x-1">
            <Price
              amount={
                prices?.default
                  ? discount > 0
                    ? (Number(prices.default) - (Number(prices.default) * discount) / 100).toFixed(
                        2
                      )
                    : prices.default
                  : '0'
              }
              currencyCode={'EUR'}
              currencyCodeClassName="hidden @[275px]/label:inline"
            />
            / {unit}
          </span>
        ) : null}
        <div className="block md:hidden">
          {prices && (
            <Price
              className="font-medium"
              amount={(
                Number(item.attributes.quantity) *
                Number(
                  prices.default
                    ? discount > 0
                      ? Number(prices.default) - (Number(prices.default) * discount) / 100
                      : prices.default
                    : 0
                )
              ).toFixed(2)}
              currencyCode={'EUR'}
              currencyCodeClassName="hidden @[275px]/label:inline"
            />
          )}
        </div>
      </div>
      <div className="col-span-1 col-start-2 row-start-3 flex justify-center gap-x-2 sm:col-span-1 sm:col-start-2 sm:row-span-3 sm:row-start-2 md:col-start-auto md:row-span-1 md:row-start-auto">
        <QuantityStepper
          handleChange={handleQuantityChange}
          id={item.id}
          value={item.attributes.quantity}
        />
        <QuantityConfirm item={item} cartId={cartId} />
      </div>
      <div className="col-span-1 col-start-2 hidden justify-between font-medium sm:col-span-1 sm:col-start-1 md:col-start-auto md:flex md:justify-end md:leading-8">
        {prices && (
          <Price
            amount={(
              Number(item.attributes.quantity) *
              Number(
                prices.default
                  ? discount > 0
                    ? (Number(prices.default) - (Number(prices.default) * discount) / 100).toFixed(
                        2
                      )
                    : prices.default
                  : 0
              )
            ).toFixed(2)}
            currencyCode={'EUR'}
            currencyCodeClassName="hidden @[275px]/label:inline"
          />
        )}
      </div>
      <div className="absolute right-0 top-0 md:static">
        <DeleteItemButton cartId={cartId} item={item} handleDeleteItem={handleDeleteItem} />
      </div>
    </div>
  );
}
