import { addToCollection } from 'components/customer/actions';
import { useSearchParams } from 'next/navigation';
import { useFormStatus } from 'react-dom';
import { Fragment, useEffect, useRef, useState, useActionState, use } from 'react';
import { Dialog, Transition } from '@headlessui/react';
import LoadingDots from 'components/loading-dots';
import toast from 'react-hot-toast';
import { useIntl } from 'react-intl';
import { CheckIcon } from 'lucide-react';
import clsx from 'clsx';

function SubmitButton({ canSubmit }: { canSubmit: boolean }) {
  const intl = useIntl();

  return (
    <button
      onClick={(e: React.FormEvent<HTMLButtonElement>) => {
        if (!canSubmit) e.preventDefault();
      }}
      aria-label={intl.formatMessage({
        id: 'product.addToCollectionButton.label',
        defaultMessage: 'Confirm'
      })}
      aria-disabled={!canSubmit}
      disabled={!canSubmit}
      className="btn bg-green-600 py-3 text-white hover:bg-green-700"
    >
      {intl.formatMessage({ id: 'product.addToCollectionButton.label', defaultMessage: 'Confirm' })}
    </button>
  );
}

export function AddToCollectionModal({
  isOpen,
  setIsOpen,
  productId
}: {
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  productId: string;
}) {
  const [collections, setCollections] = useState<any[]>([]);
  const [isFetchingCollections, setIsFetchingCollections] = useState<Boolean>(false);
  const [selectedCollection, setSelectedCollection] = useState<string | null>(null);
  const { pending } = useFormStatus();
  const [state, formAction] = useActionState(addToCollection, null);
  const searchParams = useSearchParams();
  const formRef = useRef<HTMLFormElement>(null); // Create a ref for the form
  async function fetchCollections() {
    const res = await fetch('/api/collections/customer');
    const data = await res.json();
    setCollections(data);
  }

  useEffect(() => {
    setIsFetchingCollections(true);

    fetchCollections().then(() => {
      setIsFetchingCollections(false);
    });
  }, []);

  useEffect(() => {
    if (state?.success) {
      toast.success(state.message);
      setIsOpen(false);
      if (formRef.current) {
        formRef.current.reset();
      }
    }
  }, [state, setIsOpen]);

  const intl = useIntl();

  return (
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
                id: 'customer.collections.actions.addProduct.modal.title',
                defaultMessage: 'Select Collection'
              })}
            </h2>
            <input type="hidden" name="productId" value={productId} />
            <input
              type="hidden"
              name="collectionProducts"
              value={
                collections
                  .find((c) => c.id === selectedCollection)
                  ?.products?.map((p: { id: string }) => p.id)
                  .join(',') || ''
              }
            />
            <div className="flex h-full flex-col gap-4">
              {collections && collections.length > 0 ? (
                <div className="flex max-h-[416px] flex-col gap-4 overflow-y-auto">
                  {collections.map((collection) => (
                    <label
                      key={collection.id}
                      onClick={
                        collection.products.find(
                          (product: { id: string }) => product.id === productId
                        ) == undefined
                          ? setSelectedCollection.bind(null, collection.id)
                          : () => {}
                      }
                      className={clsx(
                        '',
                        collection.products.find(
                          (product: { id: string }) => product.id === productId
                        )
                          ? ''
                          : 'cursor-pointer'
                      )}
                    >
                      <input
                        type="radio"
                        name="collectionId"
                        value={collection.id}
                        disabled={
                          collection.products.find(
                            (product: { id: string }) => product.id === productId
                          ) !== undefined
                        }
                        className="peer hidden"
                      />
                      <div
                        className={clsx(
                          'flex items-center gap-2 rounded-lg bg-slate-100 p-4',
                          collection.products.find(
                            (product: { id: string }) => product.id === productId
                          )
                            ? ''
                            : 'cursor-pointer hover:bg-blue-100 peer-checked:bg-blue-100'
                        )}
                      >
                        {collection.products.find(
                          (product: { id: string }) => product.id === productId
                        ) ? (
                          <CheckIcon className="h-6 w-6 shrink-0 text-green-500" />
                        ) : (
                          <CheckIcon className="h-6 w-6 shrink-0 text-gray-300" />
                        )}
                        <span className="truncate text-ellipsis">{collection.name}</span>
                        <span className="ml-auto shrink-0 text-sm">
                          {intl.formatMessage(
                            {
                              id: 'shoppingList.totalItems',
                              defaultMessage: `{count, plural, =0 {0 Items} one {# Item} other {# Items}}`
                            },
                            { count: collection.productCount || 0 }
                          )}
                        </span>
                      </div>
                    </label>
                  ))}
                </div>
              ) : isFetchingCollections ? (
                <div className="flex items-center">
                  <LoadingDots className="bg-black" />
                  {intl.formatMessage({
                    id: 'customer.collections.actions.addProduct.modal.loading',
                    defaultMessage: 'Loading collections...'
                  })}
                </div>
              ) : (
                <p>
                  {intl.formatMessage({
                    id: 'customer.collections.actions.addProduct.modal.noCollections',
                    defaultMessage: 'No collections found.'
                  })}
                </p>
              )}
              <div className="mt-auto flex justify-end gap-x-4">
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
                <SubmitButton canSubmit={!!selectedCollection && !pending} />
              </div>
            </div>
          </form>
        </Dialog.Panel>
      </Dialog>
    </Transition>
  );
}
