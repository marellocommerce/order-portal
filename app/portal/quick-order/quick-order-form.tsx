'use client';

import { FormEvent, useRef } from 'react';
import toast from 'react-hot-toast';
import { addToCart } from 'lib/marello';
import { ProductToAdd, CartItemError, CartItemSuccess } from 'lib/marello/types';

export default function QuickOrderForm() {
  const formRef = useRef<HTMLFormElement>(null);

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
        'Please enter at least one SKU. Make sure to enter each SKU on a separate line and the format is correct.'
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

      toast.success(`${successfulCount} product(s) added successfully.”`);
    }

    if (addToCartResponse.errors.length > 0) {
      const failedProducts =
        addToCartResponse?.errors.map((error: CartItemError) => error.productId).join(', ') ||
        'Unknown error';
      const failedCount = addToCartResponse.errors.length;

      toast.error(
        `There was an error adding ${failedCount} product(s). The product(s) may no longer be available, or there might be a typo.`
      );
    }
  }

  return (
    <>
      <form
        className=" border-slate-700 lg:border-r lg:pl-4 lg:pr-8"
        ref={formRef}
        onSubmit={handleSubmit}
      >
        <input type="hidden" name="ticketStatus" value="open" />
        <input type="hidden" name="ticketSource" value="web" />
        <input type="hidden" name="ticketPriority" value="normal" />
        <div>
          <h2 className="mb-4 text-2xl uppercase lg:mb-8">Order by SKU</h2>
          <div className="flex flex-col gap-y-4">
            <div className="mb-2">
              Add the SKUs of the products you want to add to the current shopping list. Enter each
              SKU on a separate line. Optional add a quantity seperated by a comma (sku_number,234)
            </div>
            <div className="grid grid-cols-[142px_1fr] gap-x-2 text-end lg:grid-cols-[142px_290px]">
              <label className="relative mr-3 leading-8" htmlFor="sku-list">
                Add SKUs
              </label>
              <textarea className="" name="sku-list" id="sku-list" required />
            </div>
          </div>
          <div className="col-span-full mt-8 flex justify-end">
            <button className="btn btn-primary h-12 min-w-[224px]" type="submit">
              Add to Cart
            </button>
          </div>
        </div>
      </form>
    </>
  );
}
