'use client';

import { useState } from 'react';
import { CreateCollection } from 'components/customer/collections/create-collection';
import { DeleteCollection } from 'components/customer/collections/delete-collection';
import { UpdateCollection } from 'components/customer/collections/update-collection';
import { useIntl } from 'react-intl';
import clsx from 'clsx';

export default function ClientComponent({
  initialCollections
}: {
  initialCollections: { defaultCollections: any[]; companyCollections: any[] };
}) {
  const [defaultCollections, setDefaultCollections] = useState(
    initialCollections?.defaultCollections
  );
  const [companyCollections, setCompanyCollections] = useState(
    initialCollections.companyCollections
  );

  async function fetchCollections() {
    const res = await fetch('/api/collections');
    const data = await res.json();

    setDefaultCollections(data.defaultCollections);
    setCompanyCollections(data.companyCollections);
  }
  const intl = useIntl();

  return (
    <div>
      <div className="mb-4 flex items-center justify-between gap-x-6 border-b border-primary pb-4">
        <h1 className="text-2xl uppercase md:text-3xl">
          {intl.formatMessage({
            id: 'customer.collections.title',
            defaultMessage: 'Collections'
          })}
        </h1>
        <CreateCollection onSuccess={fetchCollections} />
      </div>

      {defaultCollections.length > 0 ? (
        <div
          className={clsx(
            'grid grid-cols-1 gap-4 p-4',
            companyCollections.length > 0 ? 'mb-4 border-b border-primary pb-8' : ''
          )}
        >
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
            {defaultCollections.map((collection: any) => (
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
                <div></div>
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
      ) : null}
      {companyCollections.length > 0 ? (
        <div className="grid grid-cols-1 gap-4 p-4">
          <h2 className="text-2xl font-semibold uppercase">
            {intl.formatMessage({
              id: 'customer.collections.companyCollections',
              defaultMessage: 'Personal & Company'
            })}
          </h2>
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
            {companyCollections.map((collection: any) => (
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
                  {collection.isCurrentUser && (
                    <>
                      <UpdateCollection collection={collection} onSuccess={fetchCollections} />
                      <DeleteCollection collectionId={collection.id} onSuccess={fetchCollections} />
                    </>
                  )}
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
      ) : null}
      {defaultCollections.length === 0 && companyCollections.length === 0 && (
        <div className="">
          {intl.formatMessage({
            id: 'customer.collections.empty',
            defaultMessage: 'No collections found.'
          })}
        </div>
      )}
    </div>
  );
}
