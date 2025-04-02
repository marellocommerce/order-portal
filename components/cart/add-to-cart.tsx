'use client';

import { PlusIcon } from '@heroicons/react/24/outline';
import clsx from 'clsx';
import { useEffect, useState } from 'react';
import { addItem } from 'components/cart/actions';
import LoadingDots from 'components/loading-dots';
import { ProductToAdd } from 'lib/marello/types';
// import { ProductVariant } from 'lib/marello/types';
import { useSearchParams } from 'next/navigation';
import { useFormState, useFormStatus } from 'react-dom';
import toast from 'react-hot-toast';

function SubmitButton({
  availableForSale,
  isProductPage,
  label
}: {
  availableForSale: boolean;
  isProductPage?: boolean;
  label?: string;
}) {
  const { pending } = useFormStatus();
  const buttonClasses = `relative flex w-full items-center justify-center btn btn-primary ${isProductPage ? 'h-12' : ''}`;
  const disabledClasses = 'cursor-not-allowed opacity-60 hover:opacity-60';

  if (!availableForSale) {
    return (
      <button aria-disabled className={clsx(buttonClasses, disabledClasses)}>
        {label ? label : 'Add To Cart'}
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
        disabledClasses: pending
      })}
    >
      {label ? label : 'Add To Cart'}
    </button>
  );
}

export function AddToCart({
  productsToAdd,
  availableForSale,
  afterSubmit,
  isProductPage,
  label
}: {
  productsToAdd: ProductToAdd[];
  availableForSale: boolean;
  afterSubmit?: () => void;
  isProductPage?: boolean;
  label?: string;
}) {
  const [state, formAction] = useFormState(addItem, null);
  const { pending } = useFormStatus();

  useEffect(() => {
    if (pending) {
      toast.loading('Adding to cart...');
    }
  }, [pending]);

  useEffect(() => {
    if (state?.success && state?.message) {
      toast.success(state.message);
      afterSubmit?.();
    } else if (!state?.success && state?.message) {
      toast.error(state?.message);
    }
  }, [state]);

  const addProductAction = formAction.bind(null, productsToAdd);

  return (
    <form action={addProductAction}>
      <SubmitButton
        availableForSale={availableForSale && productsToAdd.length > 0}
        isProductPage={isProductPage}
        label={label}
      />
    </form>
  );
}
