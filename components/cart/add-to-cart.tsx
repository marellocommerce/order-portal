'use client';

import { PlusIcon } from '@heroicons/react/24/outline';
import clsx from 'clsx';
import { useEffect } from 'react';
import { addItem } from 'components/cart/actions';
import LoadingDots from 'components/loading-dots';
import { ProductToAdd } from 'lib/marello/types';
// import { ProductVariant } from 'lib/marello/types';
import { useSearchParams } from 'next/navigation';
import { useFormState, useFormStatus } from 'react-dom';

function SubmitButton({ availableForSale }: { availableForSale: boolean }) {
  const { pending } = useFormStatus();
  const buttonClasses =
    'relative flex w-full items-center justify-center btn bg-slate-600 p-4 tracking-wide text-white min-w-[160px]';
  const disabledClasses = 'cursor-not-allowed opacity-60 hover:opacity-60';

  if (!availableForSale) {
    return (
      <button aria-disabled className={clsx(buttonClasses, disabledClasses)}>
        Add To Cart
      </button>
    );
  }

  return (
    <button
      onClick={(e: React.FormEvent<HTMLButtonElement>) => {
        if (pending) e.preventDefault();
      }}
      aria-label="Add to cart"
      aria-disabled={pending}
      className={clsx(buttonClasses, {
        'hover:opacity-90': true,
        disabledClasses: pending
      })}
    >
      <div className="absolute left-0 ml-4">
        {pending ? <LoadingDots className="mb-3 bg-white" /> : null}
      </div>
      Add To Cart
    </button>
  );
}

export function AddToCart({
  productsToAdd,
  availableForSale,
  afterSubmit
}: {
  productsToAdd: ProductToAdd[];
  availableForSale: boolean;
  afterSubmit?: () => void;
}) {
  const [message, formAction] = useFormState(addItem, null);
  const searchParams = useSearchParams();

  useEffect(() => {
    if (message && message.includes('added') && typeof afterSubmit === 'function') {
      afterSubmit();
    }
  }, [message]);

  const addProductAction = formAction.bind(null, productsToAdd);

  return (
    <form action={addProductAction}>
      <SubmitButton availableForSale={availableForSale && productsToAdd.length > 0} />
      <p aria-live="polite" className="sr-only" role="status">
        {message}
      </p>
    </form>
  );
}
