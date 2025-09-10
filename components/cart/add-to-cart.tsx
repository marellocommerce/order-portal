'use client';

import { ShoppingCartIcon } from 'lucide-react';
import clsx from 'clsx';
import { useEffect, useState, useActionState } from 'react';
import { addItem } from 'components/cart/actions';
import LoadingDots from 'components/loading-dots';
import { ProductToAdd } from 'lib/marello/types';
// import { ProductVariant } from 'lib/marello/types';
import { useSearchParams } from 'next/navigation';
import { useFormStatus } from 'react-dom';
import toast from 'react-hot-toast';
import { useIntl } from 'react-intl';

function SubmitButton({
  availableForSale,
  isProductPage,
  short
}: {
  availableForSale: boolean;
  isProductPage?: boolean;
  short?: boolean;
}) {
  const { pending } = useFormStatus();
  const buttonClasses = `relative flex w-full items-center justify-center btn btn-primary ${isProductPage ? 'h-10 lg:h-12' : ''}`;
  const intl = useIntl();

  if (!availableForSale) {
    return (
      <button
        type="submit"
        form="add-to-cart-form"
        aria-disabled
        disabled={true}
        className={clsx(buttonClasses)}
      >
        {short ? (
          <ShoppingCartIcon className="h-4 w-4" />
        ) : (
          intl.formatMessage({ id: 'product.addToCart.label', defaultMessage: 'Add to Cart' })
        )}
      </button>
    );
  }

  return (
    <button
      onClick={(e: React.FormEvent<HTMLButtonElement>) => {
        if (pending) e.preventDefault();
      }}
      aria-label={intl.formatMessage({
        id: 'product.addToCart.label',
        defaultMessage: 'Add to Cart'
      })}
      aria-disabled={pending}
      disabled={pending}
      className={buttonClasses}
    >
      {short ? (
        <ShoppingCartIcon className="h-4 w-4" />
      ) : (
        intl.formatMessage({ id: 'product.addToCart.label', defaultMessage: 'Add to Cart' })
      )}
    </button>
  );
}

export function AddToCart({
  productsToAdd,
  availableForSale,
  afterSubmit,
  isProductPage,
  short
}: {
  productsToAdd: ProductToAdd[];
  availableForSale: boolean;
  afterSubmit?: () => void;
  isProductPage?: boolean;
  short?: boolean;
}) {
  const [state, formAction] = useActionState(addItem, null);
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
    <form action={addProductAction} id="add-to-cart-form">
      <SubmitButton
        availableForSale={availableForSale && productsToAdd.length > 0}
        isProductPage={isProductPage}
        short={short}
      />
    </form>
  );
}
