'use client';

import clsx from 'clsx';
import { setCurrentCart } from 'components/cart/actions';
import { useFormState, useFormStatus } from 'react-dom';
import { Cart } from 'lib/marello/types';
import { PinIcon } from 'lucide-react';

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      onClick={(e: React.FormEvent<HTMLButtonElement>) => {
        if (pending) e.preventDefault();
      }}
      // className="btn btn-secondary"
      aria-label="Remove shopping list"
      aria-disabled={pending}
    >
      <PinIcon size={16} />
    </button>
  );
}

export function SetCurrentCartButton({ cart }: { cart: Cart }) {
  const [message, formAction] = useFormState(setCurrentCart, null);

  const { current } = cart;
  const actionWithCart = formAction.bind(null, cart);

  if (current) return null;

  return (
    <form action={actionWithCart} className="flex flex-col gap-y-4">
      <SubmitButton />
      <p aria-live="polite" className="sr-only" role="status">
        {message}
      </p>
    </form>
  );
}
