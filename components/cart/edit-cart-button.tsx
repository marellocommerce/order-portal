'use client';

import { PencilIcon } from '@heroicons/react/24/solid';
import clsx from 'clsx';
import { editCart } from 'components/cart/actions';
import LoadingDots from 'components/loading-dots';
import { useState } from 'react';
import { useFormState, useFormStatus } from 'react-dom';
import { Dialog, Transition } from '@headlessui/react';
import { Cart } from 'lib/marello/types';

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      onClick={(e: React.FormEvent<HTMLButtonElement>) => {
        if (pending) e.preventDefault();
      }}
      className="rounded bg-emerald-500 py-3 text-white hover:bg-emerald-600"
      aria-label="Edit shopping list"
      aria-disabled={pending}
    >
      Confirm
    </button>
  );
}

export function EditCartButton({ cart }: { cart: Cart }) {
  const [isOpen, setIsOpen] = useState(false);
  const [message, formAction] = useFormState(editCart, null);
  const { label } = cart;

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        aria-label="Edit shopping list"
        className={'ease flex h-5 w-5 items-center justify-center transition-all duration-200'}
      >
        <PencilIcon className="hover:text-accent-3 h-4 w-4" />
      </button>

      <Transition show={isOpen}>
        <Dialog onClose={() => setIsOpen(false)} className="relative z-50">
          <Dialog.Panel className='dark:text-white" fixed left-1/2 top-1/2 flex w-full -translate-x-1/2 -translate-y-1/2 flex-col gap-y-4 border-l border-neutral-200 bg-white/80 p-6 text-black backdrop-blur-xl md:w-[500px] dark:border-neutral-700 dark:bg-black/80'>
            <form
              action={formAction}
              onSubmit={() => setIsOpen(false)}
              className="flex w-full flex-col gap-y-4"
            >
              <span className="font-semibold">Edit shoppinglist</span>
              <div className="grid w-full grid-cols-2 gap-4">
                <input type="hidden" name="cart-id" value={cart.id} />
                <input type="hidden" name="cart-label" value={cart.label} />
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
                  aria-label="Cancel"
                  className="rounded bg-red-500 py-3 text-white hover:bg-red-600"
                >
                  Cancel
                </button>
                <SubmitButton />
              </div>
            </form>
          </Dialog.Panel>
        </Dialog>
      </Transition>
      <p aria-live="polite" className="sr-only" role="status">
        {message}
      </p>
    </>
  );
}
