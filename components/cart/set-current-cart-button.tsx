'use client';

import clsx from 'clsx';
import { setCurrentCart } from 'components/cart/actions';
import { useFormState, useFormStatus } from 'react-dom';
import { Cart } from 'lib/marello/types';
import { PinIcon } from 'lucide-react';
import LoadingDots from 'components/loading-dots';
import { useEffect } from 'react';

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
      {pending ? <LoadingDots className="bg-black dark:bg-white" /> : <PinIcon size={16} />}
    </button>
  );
}

export function SetCurrentCartButton({
  cart,
  onSetCurrent
}: {
  cart: Cart;
  onSetCurrent: (id: string) => void;
}) {
  const [state, formAction] = useFormState(setCurrentCart, null);

  const { current } = cart;
  const actionWithCart = formAction.bind(null, cart);

  useEffect(() => {
    if (state && state.success) {
      onSetCurrent(cart.id);
    }
  }, [state]);

  if (current) return null;

  return (
    <form action={actionWithCart} className="flex flex-col gap-y-4">
      <SubmitButton />
    </form>
  );
}
