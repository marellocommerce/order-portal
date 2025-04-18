'use client';

import { Trash2Icon } from 'lucide-react';
import clsx from 'clsx';
import { removeCart } from 'components/cart/actions';
import LoadingDots from 'components/loading-dots';
import { useState, useEffect } from 'react';
import { useFormState, useFormStatus } from 'react-dom';
import { Dialog, Transition } from '@headlessui/react';
import toast from 'react-hot-toast';

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      onClick={(e: React.FormEvent<HTMLButtonElement>) => {
        if (pending) e.preventDefault();
      }}
      className="btn bg-emerald-500 py-3 text-white hover:bg-emerald-600"
      aria-label="Remove shopping list"
      aria-disabled={pending}
    >
      {pending ? (
        <>
          <LoadingDots className="bg-white dark:bg-white" />
          Removing
        </>
      ) : (
        'Proceed'
      )}
    </button>
  );
}

export function RemoveCartButton({
  cartId,
  onRemoveCart
}: {
  cartId: string;
  onRemoveCart: (cartId: string) => void;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [state, formAction] = useFormState(removeCart, null);
  const actionWithCartId = formAction.bind(null, cartId);

  useEffect(() => {
    if (state && state.success) {
      onRemoveCart(cartId);
      toast.success(state.message);
      setIsOpen(false);
    }
  }, [state]);

  return (
    <>
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          setIsOpen(true);
        }}
        aria-label="Delete shopping list"
        className={'ease flex h-5 w-5 items-center justify-center transition-all duration-200'}
      >
        <Trash2Icon className="hover:text-accent-3 h-4 w-4" />
      </button>

      <Transition show={isOpen}>
        <Dialog onClose={() => setIsOpen(false)} className="relative z-50">
          <Dialog.Panel className='dark:text-white" fixed left-1/2 top-1/2 flex w-full -translate-x-1/2 -translate-y-1/2 flex-col gap-y-4 border-l border-neutral-200 bg-white p-6 text-black backdrop-blur-xl md:w-[500px] dark:border-neutral-700 dark:bg-black/80'>
            <form action={actionWithCartId} className="flex w-full flex-col gap-y-4">
              Are you sure you want to delete this shopping list?
              <div className="grid w-full grid-cols-2 gap-x-4">
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  aria-label="Delete shopping list"
                  className="btn bg-red-500 py-3 text-white hover:bg-red-600"
                >
                  Cancel
                </button>
                <SubmitButton />
              </div>
            </form>
          </Dialog.Panel>
        </Dialog>
      </Transition>
    </>
  );
}
