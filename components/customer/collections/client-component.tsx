'use client';

import { useState } from 'react';
import { CreateCollection } from 'components/customer/collections/create-collection';
import { DeleteCollection } from 'components/customer/collections/delete-collection';
import { UpdateCollection } from 'components/customer/collections/update-collection';
import { useIntl } from 'react-intl';

export default function ClientComponent({ initialCollections }: { initialCollections: any[] }) {
  const [collections, setCollections] = useState(initialCollections);
  const intl = useIntl();
  const addCollection = (newCollection: any) => {
    setCollections((prev) => [...prev, newCollection]);
  };

  const removeCollection = (collectionId: string) => {
    setCollections((prev) => prev.filter((collection) => collection.id !== collectionId));
  };

  const updateCollection = (updatedCollection: any) => {
    setCollections((prev) =>
      prev.map((collection) =>
        collection.id === updatedCollection.id ? updatedCollection : collection
      )
    );
  };

  return (
    <div>
      <div className="mb-8 flex items-center justify-between gap-x-6 border-b border-primary pb-4">
        <h1 className="text-2xl uppercase md:text-3xl">
          {intl.formatMessage({
            id: 'customer.collections.title',
            defaultMessage: 'Collections'
          })}
        </h1>
        <CreateCollection onSuccess={addCollection} />
      </div>
      {collections.length > 0 ? (
        <div className="grid grid-cols-1 gap-4">
          <div className="hidden w-full grid-cols-[2fr_0.75fr_1fr_1fr_80px_120px] gap-x-8 gap-y-2 text-left font-medium md:grid">
            <div>
              {intl.formatMessage({
                id: 'customer.collections.items.name',
                defaultMessage: 'Name'
              })}
            </div>
            {/* <div>
              {intl.formatMessage({
                id: 'customer.collections.items.description',
                defaultMessage: 'Description'
              })}
            </div> */}
            <div>
              {intl.formatMessage({
                id: 'customer.collections.items.products',
                defaultMessage: 'Products'
              })}
            </div>
            <div>
              {intl.formatMessage({
                id: 'customer.collections.items.createdAt',
                defaultMessage: 'Created At'
              })}
            </div>
            <div>
              {intl.formatMessage({
                id: 'customer.collections.items.updatedAt',
                defaultMessage: 'Updated At'
              })}
            </div>
            <div>
              <span className="sr-only">
                {intl.formatMessage({
                  id: 'customer.collections.items.actions',
                  defaultMessage: 'Actions'
                })}
              </span>
            </div>
            <div>
              <span className="sr-only">
                {intl.formatMessage({
                  id: 'customer.collections.items.view',
                  defaultMessage: 'View'
                })}
              </span>
            </div>
          </div>
          <div className="flex flex-col gap-y-4 md:gap-y-2">
            {collections.map((collection: any) => (
              <div
                key={collection.id}
                className="grid grid-cols-[2fr_0.75fr_1fr_1fr_80px_120px] items-center gap-x-8"
              >
                <div className="truncate text-ellipsis">{collection.name}</div>
                {/* <div className="truncate">
                  {collection.description ? collection.description : '-'}
                </div> */}
                <div>{collection.productCount}</div>
                <div>
                  {new Date(collection.createdAt).toLocaleDateString('en-US', {
                    month: 'short',
                    day: 'numeric',
                    year: 'numeric'
                  })}
                </div>
                <div>
                  {new Date(collection.updatedAt).toLocaleDateString('en-US', {
                    month: 'short',
                    day: 'numeric',
                    year: 'numeric'
                  })}
                </div>
                <div className="flex items-center gap-x-2">
                  <UpdateCollection collection={collection} onSuccess={updateCollection} />
                  <DeleteCollection collectionId={collection.id} onSuccess={removeCollection} />
                </div>
                <div>
                  <a
                    href={`/portal/customer/collections/${collection.id}`}
                    className="btn btn-secondary"
                  >
                    {intl.formatMessage({
                      id: 'customer.collections.items.view',
                      defaultMessage: 'View'
                    })}
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <p className="text-gray-500">
          {intl.formatMessage({
            id: 'customer.collections.items.notFound',
            defaultMessage: 'No collections found.'
          })}
        </p>
      )}
    </div>
  );
}
