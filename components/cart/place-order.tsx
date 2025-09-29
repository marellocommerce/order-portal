'use client';

import { createNewOrder } from 'components/cart/actions';
import { useSearchParams } from 'next/navigation';
import { useFormStatus } from 'react-dom';
import { useRef, useEffect, useActionState } from 'react';
import toast from 'react-hot-toast';
import { useIntl } from 'react-intl';
import Price from 'components/price';

function PlaceOrderButton({ itemCount }: { itemCount: number }) {
  const { pending } = useFormStatus();
  const intl = useIntl();

  return (
    <button
      type="submit"
      // onClick={(e: React.FormEvent<HTMLButtonElement>) => {
      //   if (pending) e.preventDefault();
      // }}
      disabled={itemCount === 0 || pending}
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

export function PlaceOrder({
  shoppingListId,
  itemCount,
  addresses,
  cartData,
  currency
}: {
  currency: string;
  shoppingListId: string;
  itemCount: number;
  addresses: any;
  cartData: {
    label: string;
    totalQuantity: number;
    totalItems: number;
    totals: {
      subtotal: string;
      grandTotal: string;
      tax: string;
      shippingCost: string;
    };
  };
}) {
  const [state, formAction] = useActionState(createNewOrder, null);
  const searchParams = useSearchParams();
  const formRef = useRef<HTMLFormElement>(null); // Create a ref for the form
  const intl = useIntl();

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

  const { label, totalQuantity, totalItems, totals } = cartData;
  const { subtotal, grandTotal, tax, shippingCost } = totals;

  const createCartAction = async (formData: FormData) => {
    await formAction(formData);
  };

  return (
    <form
      ref={formRef}
      action={createCartAction}
      className="sticky top-24 flex h-fit w-full flex-col rounded-lg bg-slate-100 p-4 "
    >
      <input type="hidden" name="shoppingListId" value={shoppingListId}></input>
      <div className="mb-4 border-b border-slate-300 pb-4">
        <span className="mb-2 block font-medium">{label}</span>
        <div className="flex items-center gap-1">
          <span>{totalQuantity} items</span>|
          <span>
            {intl.formatMessage(
              {
                id: 'shoppingList.form.totalItems.label',
                defaultMessage: '{totalItems} products'
              },
              {
                totalItems
              }
            )}
          </span>
        </div>
      </div>
      <div className="flex flex-col gap-y-4">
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
        <div className="flex flex-col gap-2">
          {subtotal && (
            <div className="flex items-center justify-between">
              <span className="font-semibold">
                {intl.formatMessage({
                  id: 'shoppingList.form.subtotal.label',
                  defaultMessage: 'Subtotal'
                })}
              </span>
              <Price
                amount={subtotal}
                currencyCode={currency}
                currencyCodeClassName="hidden @[275px]/label:inline"
              />
            </div>
          )}
          {tax && (
            <div className="flex items-center justify-between">
              <span className="font-semibold">
                {intl.formatMessage({
                  id: 'shoppingList.form.tax.label',
                  defaultMessage: 'Tax'
                })}
              </span>
              <Price
                amount={tax}
                currencyCode={currency}
                currencyCodeClassName="hidden @[275px]/label:inline"
              />
            </div>
          )}
          {shippingCost && (
            <div className="flex items-center justify-between">
              <span className="font-semibold">
                {intl.formatMessage({
                  id: 'shoppingList.form.shippingCost.label',
                  defaultMessage: 'Shipping Cost'
                })}
              </span>
              <Price
                amount={shippingCost}
                currencyCode={currency}
                currencyCodeClassName="hidden @[275px]/label:inline"
              />
            </div>
          )}
          {grandTotal && (
            <div className="flex items-center justify-between text-xl font-semibold">
              <span className="">
                {intl.formatMessage({
                  id: 'shoppingList.form.grandTotal.label',
                  defaultMessage: 'Grand Total'
                })}
              </span>
              <Price
                amount={grandTotal}
                currencyCode={currency}
                currencyCodeClassName="hidden @[275px]/label:inline"
              />
            </div>
          )}
        </div>
        <PlaceOrderButton itemCount={itemCount} />
      </div>
    </form>
  );
}
