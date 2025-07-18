'use client';

import { PlusIcon } from 'lucide-react';
import clsx from 'clsx';
import { createNewOrder } from 'components/cart/actions';
import { useSearchParams } from 'next/navigation';
import { useFormStatus } from 'react-dom';
import { CartItem } from 'lib/marello/types';
import { useRef, useEffect, useActionState } from 'react';
import toast from 'react-hot-toast';
import { useIntl } from 'react-intl';

function PlaceOrderButton({ items }: { items: CartItem[] }) {
  const { pending } = useFormStatus();
  const intl = useIntl();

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
      {intl.formatMessage({
        id: 'shoppingList.form.placeOrderButton.label',
        defaultMessage: 'Place Order'
      })}
    </button>
  );
}

export function PlaceOrder({ items, addresses }: { items: CartItem[]; addresses: any }) {
  const [state, formAction] = useActionState(createNewOrder, null);
  const searchParams = useSearchParams();
  const formRef = useRef<HTMLFormElement>(null); // Create a ref for the form
  const intl = useIntl();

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
        <span className="mb-1 block font-medium">
          {intl.formatMessage({
            id: 'shoppingList.form.shippingAddress.label',
            defaultMessage: 'Shipping Address'
          })}
        </span>
        {addresses && addresses.length > 0 ? (
          <select
            name="shipping-address"
            className="h-10"
            onInvalid={(e) =>
              (e.target as HTMLInputElement).setCustomValidity(
                intl.formatMessage({
                  id: 'shoppingList.form.shippingAddress.warning',
                  defaultMessage: 'Please select a shipping address'
                })
              )
            }
            onInput={(e) => (e.target as HTMLInputElement).setCustomValidity('')}
            required
          >
            <option value="">
              {intl.formatMessage({
                id: 'shoppingList.form.shippingAddress.placeholder',
                defaultMessage: 'Select shipping address'
              })}
            </option>
            {addresses.map((address: any) => (
              <option key={address.id} value={address.id}>
                {address.street} {address.postalCode} {address.city}, {address.country}
              </option>
            ))}
          </select>
        ) : (
          <span>
            {intl.formatMessage({
              id: 'shoppingList.form.shippingAddress.noAddresses',
              defaultMessage: 'No addresses found'
            })}
          </span>
        )}
      </div>
      <div>
        <span className="mb-1 block font-medium">
          {intl.formatMessage({
            id: 'shoppingList.form.shippingDate.label',
            defaultMessage: 'Shipping Date'
          })}
        </span>
        <input
          className="h-10"
          type="date"
          name="shipping-date"
          min={new Date().toISOString().split('T')[0]} // Set minimum date to today
          placeholder={intl.formatMessage({
            id: 'shoppingList.form.shippingDate.placeholder',
            defaultMessage: 'dd/mm/yyyy'
          })}
        />
      </div>
      <div>
        <span className="mb-1 block font-medium">
          {intl.formatMessage({
            id: 'shoppingList.form.poNumber.label',
            defaultMessage: 'PO Number'
          })}
        </span>
        <input
          type="text"
          name="po-number"
          placeholder={intl.formatMessage({
            id: 'shoppingList.form.poNumber.placeholder',
            defaultMessage: 'Enter your PO number'
          })}
        />
      </div>
      <div>
        <span className="mb-1 block font-medium">
          {intl.formatMessage({
            id: 'shoppingList.form.orderNote.label',
            defaultMessage: 'Order note'
          })}
        </span>
        <textarea
          name="order-note"
          placeholder={intl.formatMessage({
            id: 'shoppingList.form.orderNote.placeholder',
            defaultMessage: 'Leave a note for your vendor'
          })}
        />
      </div>
      <PlaceOrderButton items={items} />
    </form>
  );
}
