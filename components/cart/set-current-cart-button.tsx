'use client';

import { TrashIcon } from '@heroicons/react/24/outline';
import clsx from 'clsx';
import { setCurrentCart } from 'components/cart/actions';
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
      className="text-sm font-semibold"
      aria-label="Remove shopping list"
      aria-disabled={pending}
    >
      Set as current
    </button>
  );
}

export function SetCurrentCartButton({ cartId }: { cartId: string }) {
  const [message, formAction] = useFormState(setCurrentCart, null);
  const actionWithCartId = formAction.bind(null, cartId);

  return (
    <form action={actionWithCartId} className="flex w-full flex-col gap-y-4">
      <SubmitButton />
      <p aria-live="polite" className="sr-only" role="status">
        {message}
      </p>
    </form>
  );
}
