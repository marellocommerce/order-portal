import {
  getLocale,
  getOrderedProducts,
  getSalesChannelDetails,
  getCustomerData
} from 'lib/marello';
import { getServerIntl } from 'utils/getServerIntl';
import type { Metadata } from 'next';
import Link from 'next/link';
import ProductGrid from 'components/layout/product-grid';
import Pagination from 'components/pagination';
import { cookies } from 'next/headers';

const pageSize = 16;

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const intl = await getServerIntl(locale);

  return {
    title: intl.formatMessage({
      id: 'customer.menu.products.label',
      defaultMessage: 'Ordered Products'
    })
  };
}

export default async function products(props: {
  searchParams?: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const searchParams = await props.searchParams;
  const locale = await getLocale();

  const intl = await getServerIntl(locale);
  const { page } = searchParams as { [key: string]: string };

  const orderedProducts = await getOrderedProducts({
    page: page || 1,
    pageSize
  });

  const { totalCount, products } = orderedProducts;

  const salesChannelDetails = await getSalesChannelDetails();
  const customerData = await getCustomerData();
  const discountPercentage = customerData ? JSON.parse(customerData).discountPercentage : 0;
  const { currency } = salesChannelDetails;
  const totalPages = Math.ceil(totalCount / pageSize);
  const cookiesStore = await cookies();
  const initialViewMode = cookiesStore.get('productViewMode')?.value || 'list';

  return (
    <>
      <h1 className="mb-4 border-b border-slate-700 pb-4 text-2xl uppercase md:mb-8 md:text-3xl">
        {intl.formatMessage({
          id: 'customer.orderedProducts.title',
          defaultMessage: 'Ordered Products'
        })}
      </h1>
      {products.length > 0 ? (
        <>
          <ProductGrid
            products={products}
            currency={currency}
            discount={discountPercentage}
            totalCount={totalCount}
            columns={4}
            initialViewMode={initialViewMode}
          />
          {totalPages > 1 ? (
            <Pagination
              totalPages={totalPages}
              currentPage={page ? Number(page) : 1}
              basePath={`/portal/customer/ordered-products`}
            />
          ) : null}
        </>
      ) : (
        <p className="">
          {intl.formatMessage({
            id: 'customer.products.noProducts',
            defaultMessage: 'No ordered products found.'
          })}
        </p>
      )}
    </>
  );
}
