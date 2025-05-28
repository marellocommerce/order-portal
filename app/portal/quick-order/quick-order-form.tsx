'use client';

import { FormEvent, useRef } from 'react';
import toast from 'react-hot-toast';
import { addToCart } from 'lib/marello';
import { ProductToAdd, CartItemError, CartItemSuccess } from 'lib/marello/types';
import ProductScan from './product-scan';
import { useIntl } from 'react-intl';

export default function QuickOrderForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const intl = useIntl();

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);

    const skuListRaw = formData.get('sku-list') as string;
    const skuList: ProductToAdd[] = skuListRaw
      .split(/\r?\n/) // handles both Windows (\r\n) and Unix (\n) line breaks
      .map((line) => line.trim()) // trim whitespace
      .filter((line) => line !== '') // remove empty lines
      .map((line) => {
        const parts = line.split(',').map((part) => part.trim());
        const sku = parts[0] ?? ''; // fallback to empty string if undefined
        const quantity = parts[1] ? parseInt(parts[1], 10) : 1;
        return { id: sku, quantity };
      })
      .filter((item) => item.id !== '' && !isNaN(item.quantity)); // filter out invalid items

    if (skuList.length === 0) {
      toast.error(
        intl.formatMessage({
          id: 'quickOrder.error.noSkus',
          defaultMessage:
            'Please enter at least one SKU. Make sure to enter each SKU on a separate line and the format is correct.'
        })
      );
      return;
    }

    const addToCartResponse = await addToCart({ productsToAdd: skuList });

    if (addToCartResponse.cartItems.length > 0) {
      if (formRef.current) {
        formRef.current.reset();
      }

      const successfulProducts =
        addToCartResponse?.cartItems
          .map((cartItem: CartItemSuccess) => cartItem.productId)
          .join(', ') || 'Unknown products';

      const successfulCount = addToCartResponse.cartItems.length;

      toast.success(
        intl.formatMessage(
          {
            id: 'quickOrder.success.addedProducts',
            defaultMessage: '{count} product(s) added successfully.'
          },
          {
            count: successfulCount
          }
        )
      );
    }

    if (addToCartResponse.errors.length > 0) {
      const failedProducts =
        addToCartResponse?.errors.map((error: CartItemError) => error.productId).join(', ') ||
        'Unknown error';
      const failedCount = addToCartResponse.errors.length;

      toast.error(
        intl.formatMessage(
          {
            id: 'quickOrder.error.addedProducts',
            defaultMessage:
              'There was an error adding {count} product(s). The product(s) may no longer be available, or there might be a typo.'
          },
          {
            count: failedCount
          }
        )
      );
    }
  }

  return (
    <>
      <div className="flex flex-col border-slate-700 lg:border-r lg:pl-4 lg:pr-8">
        <h2 className="mb-4 text-2xl uppercase lg:mb-8">
          {intl.formatMessage({
            id: 'quickOrder.orderBySku',
            defaultMessage: 'Order by SKU'
          })}
        </h2>
        <div className="mb-6">
          {intl.formatMessage({
            id: 'quickOrder.orderBySkuDescription',
            defaultMessage:
              'Add the SKUs of the products you want to add to the current shopping list. Enter each SKU on a separate line. Optional add a quantity seperated by a comma (sku_number,234)'
          })}
        </div>
        <form ref={formRef} onSubmit={handleSubmit}>
          <div className="grid grid-cols-[142px_1fr] gap-x-2 text-end">
            <label className="relative mr-3 leading-8" htmlFor="sku-list">
              {intl.formatMessage({
                id: 'quickOrder.addSkusLabel',
                defaultMessage: 'Add SKUs'
              })}
              :
            </label>
            <textarea className="" name="sku-list" id="sku-list" required />
          </div>
          <div className="col-span-full mt-8 flex justify-end gap-x-4">
            <button className="btn btn-primary h-12 min-w-[224px]" type="submit">
              {intl.formatMessage({
                id: 'product.addToCart.label',
                defaultMessage: 'Add to Cart'
              })}
            </button>
          </div>
        </form>
        <ProductScan />
      </div>
    </>
  );
}
