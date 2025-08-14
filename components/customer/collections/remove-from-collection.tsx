import { addToCollection, removeFromCollection } from 'components/customer/actions';
import { useSearchParams } from 'next/navigation';
import { useFormStatus } from 'react-dom';
import { Fragment, useEffect, useRef, useState, useActionState, use } from 'react';
import { Dialog, Transition } from '@headlessui/react';
import LoadingDots from 'components/loading-dots';
import toast from 'react-hot-toast';
import { useIntl } from 'react-intl';
import { CheckIcon, Grid2X2XIcon } from 'lucide-react';
import clsx from 'clsx';
import { useRouter } from 'next/navigation';

function SubmitButton() {
  const { pending } = useFormStatus();
  const intl = useIntl();

  return (
    <button
      onClick={(e: React.FormEvent<HTMLButtonElement>) => {
        if (pending) e.preventDefault();
      }}
      aria-label={intl.formatMessage({
        id: 'customer.collections.actions.removeProduct.modal.remove.label',
        defaultMessage: 'Confirm'
      })}
      aria-disabled={pending}
      disabled={pending}
      type="submit"
      className="btn bg-green-600 py-3 text-white hover:bg-green-700"
    >
      {pending ? (
        <>
          <LoadingDots className="bg-white" />
          {intl.formatMessage({
            id: 'customer.collections.actions.remove.modal.loading.label',
            defaultMessage: 'Saving'
          })}
        </>
      ) : (
        intl.formatMessage({
          id: 'customer.collections.actions.remove.modal.remove.label',
          defaultMessage: 'Save'
        })
      )}
    </button>
  );
}

export function RemoveFromCollection({
  productId,
  collectionId,
  collectionProductIds
}: {
  productId: string;
  collectionId: string;
  collectionProductIds?: { id: string }[];
}) {
  const { pending } = useFormStatus();
  const [state, formAction] = useActionState(removeFromCollection, null);
  const [isOpen, setIsOpen] = useState(false);
  const router = useRouter();
  const searchParams = useSearchParams();
  const formRef = useRef<HTMLFormElement>(null); // Create a ref for the form

  useEffect(() => {
    if (state?.success) {
      toast.success(state.message);
      router.refresh();
      if (formRef.current) {
        formRef.current.reset();
      }
      setIsOpen(false);
    }
  }, [state, setIsOpen]);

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
      <Grid2X2XIcon className="h-6 w-6" />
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
          <Dialog.Panel className="fixed left-1/2 top-1/2 flex h-full w-full -translate-x-1/2 -translate-y-1/2 flex-col gap-y-4 bg-white p-6 text-black backdrop-blur-xl md:h-auto md:w-[424px] md:rounded-lg">
            <form ref={formRef} action={formAction} className="flex h-full flex-col gap-y-4">
              <h2 className="text-xl font-semibold">
                {intl.formatMessage({
                  id: 'customer.collections.actions.removeProduct.modal.title',
                  defaultMessage: 'Remove Product from Collection'
                })}
              </h2>
              <p>
                {intl.formatMessage({
                  id: 'customer.collections.actions.removeProduct.modal.description',
                  defaultMessage: 'Are you sure you want to remove it from this collection?'
                })}
              </p>
              <input type="hidden" name="productId" value={productId} />
              <input
                type="hidden"
                name="collectionProductIds"
                value={JSON.stringify(collectionProductIds)}
              />
              <input type="hidden" name="collectionId" value={collectionId} />
              <div className="flex h-full flex-col gap-4">
                <div className="mt-auto flex justify-end gap-x-4">
                  <button
                    type="button"
                    onClick={() => setIsOpen(false)}
                    aria-label="Cancel"
                    className="btn bg-red-500 py-3 text-white hover:bg-red-600"
                  >
                    {intl.formatMessage({
                      id: 'customer.collections.actions.remove.modal.cancel.label',
                      defaultMessage: 'Cancel'
                    })}
                  </button>
                  <SubmitButton />
                </div>
              </div>
            </form>
          </Dialog.Panel>
        </Dialog>
      </Transition>
    </button>
  );
}
