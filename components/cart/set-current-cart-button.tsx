'use client';

import { TrashIcon } from '@heroicons/react/24/outline';
import clsx from 'clsx';
import { setCurrentCart } from 'components/cart/actions';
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
      className="btn bg-slate-500 text-sm text-white hover:bg-slate-600"
      aria-label="Remove shopping list"
      aria-disabled={pending}
    >
      Set as current
    </button>
  );
}

export function SetCurrentCartButton({ cart }: { cart: Cart }) {
  const [message, formAction] = useFormState(setCurrentCart, null);

  const { current } = cart;
  const actionWithCart = formAction.bind(null, cart);

  if (current) return <span className="text-sm font-semibold">current</span>;

  return (
    <form action={actionWithCart} className="flex flex-col gap-y-4">
      <SubmitButton />
      <p aria-live="polite" className="sr-only" role="status">
        {message}
      </p>
    </form>
  );
}
