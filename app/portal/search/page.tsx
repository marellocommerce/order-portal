import ProductGrid from 'components/layout/product-grid';
import { defaultSort, sorting } from 'lib/constants';
import { getSearchProducts, getSalesChannelDetails, getCustomerData, getLocale } from 'lib/marello';
import Pagination from 'components/pagination';
import { Metadata } from 'next';
import { getServerIntl } from 'utils/getServerIntl';
import { cookies } from 'next/headers';

export const runtime = 'edge';

export async function generateMetadata(props: {
  searchParams?: Promise<{ [key: string]: string | string[] | undefined }>;
}): Promise<Metadata> {
  const searchParams = await props.searchParams;
  const locale = await getLocale();
  const intl = await getServerIntl(locale);
  const { q: searchValue } = searchParams as { [key: string]: string };

  const title = searchValue
    ? intl.formatMessage(
        { id: 'search.metaTitle', defaultMessage: 'Search results for "{query}"' },
        { query: searchValue }
      )
    : intl.formatMessage({ id: 'search.title', defaultMessage: 'Search' });

  return {
    title: title
  };
}

const pageSize = 20;

export default async function SearchPage(props: {
  searchParams?: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const searchParams = await props.searchParams;
  const { sort, q: searchValue, page } = searchParams as { [key: string]: string };
  const { sortKey, reverse } = sorting.find((item) => item.slug === sort) || defaultSort;
  const searchData = await getSearchProducts({ query: searchValue, page, pageSize });
  const locale = await getLocale();
  const intl = await getServerIntl(locale);

  if (!searchData) {
    return intl.formatMessage(
      { id: 'search.results.notFound', defaultMessage: 'No results found for "{query}".' },
      { query: searchValue || '' }
    );
  }

  const { products, totalCount } = searchData;
  const salesChannelDetails = await getSalesChannelDetails();
  const customerData = await getCustomerData();
  const discountPercentage = customerData ? JSON.parse(customerData).discountPercentage : 0;
  const cookiesStore = await cookies();
  const initialViewMode = cookiesStore.get('productViewMode')?.value || 'grid';

  const { currency } = salesChannelDetails;

  const totalPages = Math.ceil(totalCount / pageSize);

  return (
    <>
      {searchValue ? (
        <p className="mb-4 text-2xl">
          {products.length === 0
            ? intl.formatMessage(
                {
                  id: 'search.results.notFound',
                  defaultMessage: 'No results found for "{query}".'
                },
                { query: searchValue || '' }
              )
            : intl.formatMessage(
                {
                  id: 'search.results.title',
                  defaultMessage: 'Found {count} result(s) for <b>"{query}"</b>'
                },
                {
                  count: products.length,
                  query: searchValue || '',
                  b: (chunks: any) => <strong className="font-bold">{chunks}</strong>
                }
              )}
        </p>
      ) : null}
      {products.length > 0 ? (
        <>
          <ProductGrid
            products={products}
            currency={currency}
            discount={discountPercentage}
            totalCount={totalCount}
            initialViewMode={initialViewMode}
          />
          {totalPages > 1 ? (
            <Pagination
              totalPages={totalPages}
              currentPage={page ? Number(page) : 1}
              basePath={`/portal/search?q=` + searchValue}
            />
          ) : null}
        </>
      ) : null}
    </>
  );
}
