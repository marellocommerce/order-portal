'use client';

import { Trash2Icon } from 'lucide-react';
import clsx from 'clsx';
import { removeItem } from 'components/cart/actions';
import type { CartItem } from 'lib/marello/types';
import { Dialog, Transition } from '@headlessui/react';
import { Fragment, useState, useActionState } from 'react';
import { useFormStatus } from 'react-dom';

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      onClick={(e: React.FormEvent<HTMLButtonElement>) => {
        if (pending) e.preventDefault();
      }}
      className="btn bg-green-600 py-2 text-white hover:bg-green-700"
      aria-label="Delete shopping list item"
      aria-disabled={pending}
    >
      Proceed
    </button>
  );
}

export function DeleteItemButton({
  cartId,
  item,
  handleDeleteItem
}: {
  cartId: string;
  item: CartItem;
  handleDeleteItem: any;
}) {
  const [message, formAction] = useActionState(removeItem, null);
  const [isOpen, setIsOpen] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData();
    formData.append('lineId', item.id);
    formData.append('cartId', cartId);

    await formAction(formData);

    handleDeleteItem(item.id);

    setIsOpen(false);
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        aria-label="Delete shopping list"
        className={
          'ease flex h-6 w-6 items-center justify-center transition-all duration-200 md:h-8'
        }
      >
        <Trash2Icon className="hover:text-accent-3 h-5 w-5 text-slate-800" />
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
          <Dialog.Panel className="fixed left-1/2 top-1/2 flex w-full -translate-x-1/2 -translate-y-1/2 flex-col gap-y-4 border-l border-neutral-200 bg-white p-6 text-black backdrop-blur-xl md:w-[500px]">
            <form
              action={formAction}
              onSubmit={handleSubmit}
              className="flex w-full flex-col gap-y-4"
            >
              <h2 className="text-xl font-semibold">Delete Item</h2>
              Are you sure you want to remove this item from your shopping list?
              <div className="grid w-full grid-cols-2 gap-x-4">
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  aria-label="Delete shopping list"
                  className="btn bg-red-500 text-white hover:bg-red-600"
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
