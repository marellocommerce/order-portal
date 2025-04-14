'use client';

import { PlusIcon } from 'lucide-react';
import clsx from 'clsx';
import { createNewCart } from 'components/cart/actions';
import { useSearchParams } from 'next/navigation';
import { useFormState, useFormStatus } from 'react-dom';
import { Fragment, useEffect, useRef, useState } from 'react';
import { Dialog, Transition } from '@headlessui/react';
import LoadingDots from 'components/loading-dots';
import toast from 'react-hot-toast';

function CreateCartButton() {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      onClick={(e: React.FormEvent<HTMLButtonElement>) => {
        if (pending) e.preventDefault();
      }}
      aria-label="Create cart"
      aria-disabled={pending}
      className="btn bg-emerald-500 py-3 text-white hover:bg-emerald-600"
    >
      {pending ? (
        <>
          <LoadingDots className="bg-white dark:bg-white" />
          Creating
        </>
      ) : (
        <>Create</>
      )}
    </button>
  );
}

export function CreateCart({
  onCreateCart
}: {
  onCreateCart: (cartId: string, cartLabel: string) => void;
}) {
  const [state, formAction] = useFormState(createNewCart, null);
  const searchParams = useSearchParams();
  const formRef = useRef<HTMLFormElement>(null); // Create a ref for the form
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (state && state.success) {
      onCreateCart(state.id, state.label);
      toast.success(state.message);
      setIsOpen(false);
    }
  }, [state]);

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        aria-label="Delete shopping list"
        className={'btn btn-primary'}
      >
        Create cart
      </button>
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
          <Dialog.Panel className='dark:text-white" fixed left-1/2 top-1/2 flex w-full -translate-x-1/2 -translate-y-1/2 flex-col gap-y-4 border-l border-neutral-200 bg-white p-6 text-black backdrop-blur-xl md:w-[500px] dark:border-neutral-700 dark:bg-black/80'>
            <form ref={formRef} action={formAction} className="flex flex-col gap-y-2">
              <h3 className="font-semibold">Create a new shopping list</h3>
              <div className="grid grid-cols-2 gap-4">
                <input className="col-span-full" type="text" name="cart-name" placeholder="Name" />
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  aria-label="Cancel"
                  className="btn bg-red-500 py-3 text-white hover:bg-red-600"
                >
                  Cancel
                </button>
                <CreateCartButton />
              </div>
            </form>
          </Dialog.Panel>
        </Dialog>
      </Transition>
    </>
  );
}
