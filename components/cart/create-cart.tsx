'use client';

import { PlusIcon } from '@heroicons/react/24/outline';
import clsx from 'clsx';
import { createNewCart } from 'components/cart/actions';
import { useSearchParams } from 'next/navigation';
import { useFormState, useFormStatus } from 'react-dom';
import { useRef } from 'react';

function CreateCartButton() {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      // onClick={(e: React.FormEvent<HTMLButtonElement>) => {
      //   if (pending) e.preventDefault();
      // }}
      aria-label="Create cart"
      aria-disabled={pending}
      className="rounded-r bg-slate-500 p-2 text-center leading-none text-white hover:bg-slate-600"
    >
      Create
    </button>
  );
}

export function CreateCart() {
  const [message, formAction] = useFormState(createNewCart, null);
  const searchParams = useSearchParams();
  const formRef = useRef<HTMLFormElement>(null); // Create a ref for the form

  const createCartAction = async (formData: FormData) => {
    await formAction(formData);
    formRef.current?.reset(); // Reset the form after submission
  };

  return (
    <form ref={formRef} action={createCartAction} className="flex flex-col gap-y-2">
      <h3>Create a new shopping list</h3>
      <div className="flex">
        <input type="text" name="cart-name" placeholder="Shopping list" />
        <CreateCartButton />
      </div>
      <p aria-live="polite" className="sr-only" role="status">
        {message}
      </p>
    </form>
  );
}
