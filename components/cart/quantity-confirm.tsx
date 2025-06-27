'use client';

import { CheckIcon } from 'lucide-react';
import clsx from 'clsx';
import { editItemQuantity } from 'components/cart/actions';
import type { CartItem } from 'lib/marello/types';
import { Dialog, Transition } from '@headlessui/react';
import { Fragment, useEffect, useState, useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import toast from 'react-hot-toast';

function SubmitButton({ item, originalItem }: { item: CartItem; originalItem: CartItem }) {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      onClick={(e: React.FormEvent<HTMLButtonElement>) => {
        if (pending) e.preventDefault();
      }}
      className={clsx('flex h-8 w-8 items-center justify-center rounded-lg text-white', {
        'bg-green-600 hover:bg-green-700':
          item.attributes.quantity !== originalItem.attributes.quantity,
        'pointer-events-none bg-gray-300':
          item.attributes.quantity === originalItem.attributes.quantity
      })}
      aria-label="Confirm item quantity"
      aria-disabled={pending}
    >
      <CheckIcon className="h-6 w-6 text-white" />
    </button>
  );
}

export function QuantityConfirm({ cartId, item }: { cartId: string; item: CartItem }) {
  const [state, formAction] = useActionState(editItemQuantity, null);
  const [originalItem, setOriginalItem] = useState({ ...item });

  useEffect(() => {
    if (state) {
      if ((state.success = true)) {
        toast.success(state.message);
        setOriginalItem((prev) => ({
          ...prev,
          attributes: {
            ...prev.attributes,
            quantity: item.attributes.quantity
          }
        }));
      } else {
        toast.error(state.message);
      }
    }
  }, [state]);

  return (
    <>
      <form action={formAction}>
        <input type="hidden" name="cartId" value={cartId} />
        <input type="hidden" name="lineId" value={item.id} />
        <input type="hidden" name="quantity" value={item.attributes.quantity} />
        <SubmitButton item={item} originalItem={originalItem} />
      </form>
    </>
  );
}
