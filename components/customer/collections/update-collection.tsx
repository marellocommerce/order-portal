'use client';

import { updateCollectionAction } from 'components/customer/actions';
import { useSearchParams } from 'next/navigation';
import { useFormStatus } from 'react-dom';
import { Fragment, useEffect, useRef, useState, useActionState } from 'react';
import { Dialog, Transition } from '@headlessui/react';
import LoadingDots from 'components/loading-dots';
import toast from 'react-hot-toast';
import { useIntl } from 'react-intl';
import { PencilLineIcon } from 'lucide-react';

function CreateCollectionButton() {
  const { pending } = useFormStatus();
  const intl = useIntl();

  return (
    <button
      type="submit"
      onClick={(e: React.FormEvent<HTMLButtonElement>) => {
        if (pending) e.preventDefault();
      }}
      aria-label="Create collection"
      aria-disabled={pending}
      className="btn bg-green-600 py-3 text-white hover:bg-green-700"
    >
      {pending ? (
        <>
          <LoadingDots className="bg-white" />
          {intl.formatMessage({
            id: 'customer.collections.actions.update.modal.loading.label',
            defaultMessage: 'Saving'
          })}
        </>
      ) : (
        intl.formatMessage({
          id: 'customer.collections.actions.update.modal.save.label',
          defaultMessage: 'Save'
        })
      )}
    </button>
  );
}

export function UpdateCollection({
  collection,
  onSuccess
}: {
  collection: any;
  onSuccess?: () => void;
}) {
  const [state, formAction] = useActionState(updateCollectionAction, null);
  const searchParams = useSearchParams();
  const formRef = useRef<HTMLFormElement>(null); // Create a ref for the form
  const [isOpen, setIsOpen] = useState(false);
  const intl = useIntl();
  const { isPersonal } = collection;
  useEffect(() => {
    if (state && state.success) {
      if (onSuccess) {
        onSuccess();
      }
      toast.success(state.message);
      setIsOpen(false);
    }
  }, [state]);

  return (
    <button
      type="button"
      onClick={() => setIsOpen(true)}
      aria-label={intl.formatMessage({
        id: 'customer.collections.actions.create.label',
        defaultMessage: 'Add Collection'
      })}
      className={''}
    >
      <PencilLineIcon className="h-5 w-5" />

      <Transition show={isOpen}>
        <Dialog onClose={() => setIsOpen(false)} className="relative z-50">
          <Transition.Child
            as={Fragment}
            enter="transition-all ease-in-out duration-300"
            enterFrom="opacity-0 backdrop-blur-none"
            enterTo="opacity-100 backdrop-blur-[.5px]"
            leave="transition-all ease-in-out duration-200"
            leaveFrom="opacity-100 backdrop-blur-[.5px]"
            leaveTo="opacity-0 backdrop-blur-none"
          >
            <div className="fixed inset-0 bg-black/30" aria-hidden="true" />
          </Transition.Child>
          <Dialog.Panel className="fixed left-1/2 top-1/2 flex w-full -translate-x-1/2 -translate-y-1/2 flex-col gap-y-4 border-l border-neutral-200 bg-white p-6 text-black backdrop-blur-xl md:w-[500px]">
            <form ref={formRef} action={formAction} className="flex flex-col gap-y-4">
              <h2 className="text-xl font-semibold">
                {intl.formatMessage({
                  id: 'customer.collections.actions.create.modal.title',
                  defaultMessage: 'Add a new collection'
                })}
              </h2>
              <div className="grid grid-cols-2 gap-4">
                <input type="hidden" name="collectionId" value={collection.id} />
                <input
                  className="col-span-full"
                  type="text"
                  name="name"
                  placeholder={intl.formatMessage({
                    id: 'customer.collections.actions.create.modal.name.placeholder',
                    defaultMessage: 'Enter a name for your collection'
                  })}
                  required
                  defaultValue={collection.name}
                  autoFocus
                />
                <textarea
                  className="col-span-full"
                  name="description"
                  placeholder={intl.formatMessage({
                    id: 'customer.collections.actions.create.modal.description.placeholder',
                    defaultMessage: 'Enter a description for your collection'
                  })}
                  defaultValue={collection.description}
                />
                <label className="col-span-full flex items-center gap-2">
                  <input
                    type="checkbox"
                    name="isPersonal"
                    className="h-4 w-4 rounded-sm border-gray-300 text-blue-600 focus:ring-blue-500"
                    defaultChecked={isPersonal}
                  />
                  {intl.formatMessage({
                    id: 'customer.collections.actions.create.modal.personal.label',
                    defaultMessage: 'Personal collection'
                  })}
                </label>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  aria-label="Cancel"
                  className="btn bg-red-500 py-3 text-white hover:bg-red-600"
                >
                  {intl.formatMessage({
                    id: 'customer.collections.actions.create.modal.cancel.label',
                    defaultMessage: 'Cancel'
                  })}
                </button>
                <CreateCollectionButton />
              </div>
            </form>
          </Dialog.Panel>
        </Dialog>
      </Transition>
    </button>
  );
}
