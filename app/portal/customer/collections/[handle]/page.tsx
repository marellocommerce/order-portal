import {
  getLocale,
  getCollectionDetails,
  getCategoryProducts,
  getSalesChannelDetails,
  getCustomerData
} from 'lib/marello';
import { getServerIntl } from 'utils/getServerIntl';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ChevronLeftIcon } from 'lucide-react';
import ProductGrid from 'components/layout/product-grid';
import Pagination from 'components/pagination';
import { cookies } from 'next/headers';

const pageSize = 20;

export async function generateMetadata(props: {
  params: Promise<{ handle: string }>;
}): Promise<Metadata> {
  const params = await props.params;
  return {
    title: params.handle || ''
  };
}
export default async function Collections(props: {
  params: Promise<{ handle: string }>;
  searchParams?: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const params = await props.params;
  const locale = await getLocale();
  const intl = await getServerIntl(locale);
  const searchParams = await props.searchParams;
  const { page, sort_by, sort_order, q } = searchParams as { [key: string]: string };

  const collectionDetails = await getCollectionDetails(params.handle);
  const productData = await getCategoryProducts({
    collection: params.handle,
    page: page || 1,
    pageSize,
    sortBy: sort_by || 'createdAt',
    sortOrder: sort_order || 'desc',
    searchQuery: q || ''
  });

  const { products, totalCount } = productData;
  const salesChannelDetails = await getSalesChannelDetails();
  const customerData = await getCustomerData();
  const discountPercentage = customerData ? JSON.parse(customerData).discountPercentage : 0;
  const { currency } = salesChannelDetails;
  const totalPages = Math.ceil(totalCount / pageSize);

  const cookiesStore = await cookies();
  const initialViewMode = cookiesStore.get('productViewMode')?.value || 'grid';

  if (!collectionDetails)
    return (
      <div className="">
        <h1 className="text-2xl font-bold">
          {intl.formatMessage({
            id: 'collection.notFound',
            defaultMessage: 'Collection not found'
          })}
        </h1>
      </div>
    );

  const { name, description, createdAt, updatedAt } = collectionDetails;

  return (
    <div>
      <div className="relative">
        <Link
          href="/portal/customer/collections"
          className="absolute bottom-full mb-2 ml-2 font-medium hover:underline md:mb-5"
        >
          <ChevronLeftIcon className="-ml-4 -mt-1 mr-2 inline-block h-4 w-4" />
          {intl.formatMessage({
            id: 'customer.collection.back',
            defaultMessage: 'Back to collection overview'
          })}
        </Link>
      </div>
      <h1 className="mb-4 border-b border-slate-700 pb-4 text-2xl uppercase md:mb-8 md:text-3xl">
        {name}
      </h1>
      <div className="pb-4 md:px-4 md:pb-8 ">
        <h2 className="mb-6 text-xl uppercase md:text-2xl">
          {intl.formatMessage({
            id: 'customer.collection.details.label',
            defaultMessage: 'Collection Details'
          })}
        </h2>
        <div className="grid w-3/4 grid-cols-[1fr_2fr] gap-y-2">
          {name && (
            <>
              <span className="font-medium">
                {intl.formatMessage({
                  id: 'customer.collection.name.label',
                  defaultMessage: 'Name'
                })}
              </span>
              <p>{name}</p>
            </>
          )}
          {description && (
            <>
              <span className="font-medium">
                {intl.formatMessage({
                  id: 'customer.collection.description.label',
                  defaultMessage: 'Description'
                })}
              </span>
              <p>{description}</p>
            </>
          )}
          {createdAt && (
            <>
              <span className="font-medium">
                {intl.formatMessage({
                  id: 'customer.collection.createdAt.label',
                  defaultMessage: 'Created At'
                })}
              </span>
              <p>
                {new Date(createdAt).toLocaleDateString('en-US', {
                  month: 'short',
                  day: 'numeric',
                  year: 'numeric',
                  hour: 'numeric',
                  minute: '2-digit',
                  hour12: true
                })}
              </p>
            </>
          )}
          {updatedAt && (
            <>
              <span className="font-medium">
                {intl.formatMessage({
                  id: 'customer.collection.updatedAt.label',
                  defaultMessage: 'Updated At'
                })}
              </span>
              <p>
                {new Date(updatedAt).toLocaleDateString('en-US', {
                  month: 'short',
                  day: 'numeric',
                  year: 'numeric',
                  hour: 'numeric',
                  minute: '2-digit',
                  hour12: true
                })}
              </p>
            </>
          )}
        </div>
      </div>
      {products.length === 0 ? (
        <p className="py-3 text-lg">
          {intl.formatMessage({
            id: 'customer.collection.products.notFound',
            defaultMessage: 'No products found in this collection.'
          })}
        </p>
      ) : (
        <div className="">
          <h2 className="mb-2 text-xl uppercase md:px-4 md:text-2xl">
            {intl.formatMessage({
              id: 'customer.collection.products.title',
              defaultMessage: 'Products'
            })}
          </h2>
          <ProductGrid
            products={products}
            currency={currency}
            discount={discountPercentage}
            columns={4}
            totalCount={totalCount}
            collectionId={params.handle}
            initialViewMode={initialViewMode}
            basePath={`/portal/customer/collections/` + params.handle}
            searchable={true}
          />
          {totalPages > 1 ? (
            <Pagination
              totalPages={totalPages}
              currentPage={page ? Number(page) : 1}
              basePath={`/portal/customer/collections/` + params.handle}
            />
          ) : null}
        </div>
      )}
    </div>
  );
}
