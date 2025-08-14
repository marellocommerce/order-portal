'use client';

import { PencilLineIcon } from 'lucide-react';
import clsx from 'clsx';
import { editCart } from 'components/cart/actions';
import LoadingDots from 'components/loading-dots';
import { useState, useEffect, Fragment, useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import { Dialog, Transition } from '@headlessui/react';
import { Cart } from 'lib/marello/types';
import toast from 'react-hot-toast';
import { useIntl } from 'react-intl';

function SubmitButton() {
  const { pending } = useFormStatus();
  const intl = useIntl();
  return (
    <button
      type="submit"
      onClick={(e: React.FormEvent<HTMLButtonElement>) => {
        if (pending) e.preventDefault();
      }}
      className="btn bg-green-600 py-3 text-white hover:bg-green-700"
      aria-label={intl.formatMessage({
        id: 'shoppingList.actions.edit.modal.save.label',
        defaultMessage: 'Save'
      })}
      aria-disabled={pending}
    >
      {pending ? (
        <>
          <LoadingDots className="bg-white" />
          {intl.formatMessage({
            id: 'shoppingList.actions.edit.modal.loading.label',
            defaultMessage: 'Saving'
          })}
        </>
      ) : (
        intl.formatMessage({
          id: 'shoppingList.actions.edit.modal.save.label',
          defaultMessage: 'Save'
        })
      )}
    </button>
  );
}

export function EditCartButton({
  cart,
  onEditCart
}: {
  cart: Cart;
  onEditCart?: (cartId: string, cartLabel: string) => void;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [state, formAction] = useActionState(editCart, null);
  const { label, totalQuantity } = cart;
  const intl = useIntl();

  useEffect(() => {
    if (state && state.success) {
      if (onEditCart) {
        onEditCart(cart.id, state.label);
      }
      toast.success(state.message);
      setIsOpen(false);
    }
  }, [state]);

  return (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        setIsOpen(true);
      }}
      aria-label={intl.formatMessage({
        id: 'shoppingList.actions.edit.modal.title',
        defaultMessage: 'Edit Shopping List'
      })}
      className={'ease flex h-5 w-5 items-center justify-center transition-all duration-200'}
    >
      <PencilLineIcon className="hover:text-accent-3 h-4 w-4" />
      <Transition show={isOpen}>
        <Dialog onClose={() => setIsOpen(false)} className="relative z-50">
          <Transition.Child
            as={Fragment}
            enter="transition-all ease-in-out duration-300"
            enterFrom="opacity-0 backdrop-blur-none"
            enterTo="opacity-100 backdrop-blur-[.5px]"
            leave="transition-all ease-in-out duration-200"
            leaveFrom="opacity-100 backdrop-blur-[.5px]"
            leaveTo="opacity-0 backdrop-blur-none"
          >
            <div className="fixed inset-0 bg-black/30" aria-hidden="true" />
          </Transition.Child>
          <Dialog.Panel className="fixed left-1/2 top-1/2 flex w-full -translate-x-1/2 -translate-y-1/2 flex-col gap-y-4 border-l border-neutral-200 bg-white p-6 text-black backdrop-blur-xl md:w-[500px]">
            <form action={formAction} className="flex w-full flex-col gap-y-4">
              <h2 className="text-xl font-semibold">
                {intl.formatMessage({
                  id: 'shoppingList.actions.edit.modal.title',
                  defaultMessage: 'Edit shopping list'
                })}
              </h2>
              <div className="grid w-full grid-cols-2 gap-4">
                <input type="hidden" name="cart-id" value={cart.id} />
                <input type="hidden" name="cart-label" value={cart.label} />
                <input type="hidden" name="cart-total-quantity" value={totalQuantity.toString()} />
                <input type="hidden" name="cart-current" value={cart.current.toString()} />
                <input
                  type="text"
                  name="cart-new-label"
                  defaultValue={label}
                  className="input col-span-2"
                />
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  aria-label={intl.formatMessage({
                    id: 'shoppingList.actions.edit.modal.cancel.label',
                    defaultMessage: 'Cancel'
                  })}
                  className="btn bg-red-500 py-3 text-white hover:bg-red-600"
                >
                  {intl.formatMessage({
                    id: 'shoppingList.actions.edit.modal.cancel.label',
                    defaultMessage: 'Cancel'
                  })}
                </button>
                <SubmitButton />
              </div>
            </form>
          </Dialog.Panel>
        </Dialog>
      </Transition>
    </button>
  );
}
