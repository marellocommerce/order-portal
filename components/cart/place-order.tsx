'use client';

import { PlusIcon } from 'lucide-react';
import clsx from 'clsx';
import { createNewOrder } from 'components/cart/actions';
import { useSearchParams } from 'next/navigation';
import { useFormState, useFormStatus } from 'react-dom';
import { CartItem } from 'lib/marello/types';
import { useRef, useEffect } from 'react';
import toast from 'react-hot-toast';

function PlaceOrderButton({ items }: { items: CartItem[] }) {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      // onClick={(e: React.FormEvent<HTMLButtonElement>) => {
      //   if (pending) e.preventDefault();
      // }}
      disabled={items.length === 0 || pending}
      aria-label="Create cart"
      aria-disabled={pending}
      className="btn btn-primary h-12"
    >
      Place order
    </button>
  );
}

export function PlaceOrder({ items, addresses }: { items: CartItem[]; addresses: any }) {
  const [state, formAction] = useFormState(createNewOrder, null);
  const searchParams = useSearchParams();
  const formRef = useRef<HTMLFormElement>(null); // Create a ref for the form
  const formattedItems = items.map((item: CartItem) => {
    return {
      id: item.id,
      sku: item.attributes.productSku,
      quantity: item.attributes.quantity,
      price: item.productData?.prices?.default,
      total: Number(item.productData?.prices?.default) * item.attributes.quantity
    };
  });

  useEffect(() => {
    if (state?.success && state?.message) {
      if (formRef.current) {
        formRef.current.reset();
      }
      toast.success(state.message);
    } else if (!state?.success && state?.message) {
      toast.error(state?.message);
    }
  }, [state]);

  const createCartAction = async (formData: FormData) => {
    await formAction(formData);
  };

  return (
    <form
      ref={formRef}
      action={createCartAction}
      className="sticky top-0 flex h-fit w-full flex-col gap-y-4 rounded-lg bg-slate-100 p-4 "
    >
      <input type="hidden" name="items" value={JSON.stringify(formattedItems)}></input>
      <div>
        <span className="mb-1 block font-medium">Shipping address</span>
        <select name="shipping-address" className="h-10" required>
          <option value="">Select shipping address</option>
          {addresses.map((address: any) => (
            <option key={address.id} value={address.id}>
              {address.street} {address.postalCode} {address.city}, {address.country}
            </option>
          ))}
        </select>
      </div>
      <div>
        <span className="mb-1 block font-medium">Shipping date</span>
        <input className="h-10" type="date" name="shipping-date" placeholder="dd-mm-yyyy"></input>
      </div>
      <div>
        <span className="mb-1 block font-medium">PO Number</span>
        <input type="text" name="po-number" placeholder=""></input>
      </div>
      <div>
        <span className="mb-1 block font-medium">Order note</span>
        <textarea name="order-note" placeholder="Leave a note for your vendor"></textarea>
      </div>
      <PlaceOrderButton items={items} />
    </form>
  );
}
