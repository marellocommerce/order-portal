'use client';

import { TrashIcon } from '@heroicons/react/24/outline';
import clsx from 'clsx';
import { removeCart } from 'components/cart/actions';
import LoadingDots from 'components/loading-dots';
import { useState } from 'react';
import { useFormState, useFormStatus } from 'react-dom';
import { Dialog, Transition } from '@headlessui/react';

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      onClick={(e: React.FormEvent<HTMLButtonElement>) => {
        if (pending) e.preventDefault();
      }}
      className="rounded bg-emerald-500 py-3 text-white hover:bg-emerald-600"
      aria-label="Remove shopping list"
      aria-disabled={pending}
    >
      Proceed
    </button>
  );
}

export function RemoveCartButton({ cartId }: { cartId: string }) {
  const [isOpen, setIsOpen] = useState(false);
  const [message, formAction] = useFormState(removeCart, null);
  const actionWithCartId = formAction.bind(null, cartId);

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        aria-label="Delete shopping list"
        className={
          'ease justify-centertransition-all flex h-[17px] w-[17px] items-center duration-200'
        }
      >
        <TrashIcon className="hover:text-accent-3 mx-[1px] h-4 w-4 text-red-500" />
      </button>

      <Transition show={isOpen}>
        <Dialog onClose={() => setIsOpen(false)} className="relative z-50">
          <Dialog.Panel className='dark:text-white" fixed left-1/2 top-1/2 flex w-full -translate-x-1/2 -translate-y-1/2 flex-col gap-y-4 border-l border-neutral-200 bg-white/80 p-6 text-black backdrop-blur-xl md:w-[500px] dark:border-neutral-700 dark:bg-black/80'>
            <form action={actionWithCartId} className="flex w-full flex-col gap-y-4">
              Are you sure you want to delete this shopping list?
              <div className="grid w-full grid-cols-2 gap-x-4">
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  aria-label="Delete shopping list"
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
