'use client';

import { createNewCollection } from 'components/customer/actions';
import { useSearchParams } from 'next/navigation';
import { useFormStatus } from 'react-dom';
import { Fragment, useEffect, useRef, useState, useActionState } from 'react';
import { Dialog, Transition } from '@headlessui/react';
import LoadingDots from 'components/loading-dots';
import toast from 'react-hot-toast';
import { useIntl } from 'react-intl';
import { Grid2X2PlusIcon } from 'lucide-react';
import { AddToCollectionModal } from './collection-modal';

export function AddToCollection({
  onSuccess,
  productId
}: {
  onSuccess?: (newCollection: any) => void;
  productId: string;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const intl = useIntl();

  return (
    <button
      type="button"
      onClick={() => setIsOpen(true)}
      aria-label={intl.formatMessage({
        id: 'customer.collections.actions.create.label',
        defaultMessage: 'Add Collection'
      })}
      className={'flex items-center justify-center'}
    >
      <Grid2X2PlusIcon className="h-6 w-6" />
      {isOpen && (
        <AddToCollectionModal isOpen={isOpen} setIsOpen={setIsOpen} productId={productId} />
      )}
    </button>
  );
}
