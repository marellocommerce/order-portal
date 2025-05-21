import Grid from 'components/grid';
import ProductGrid from 'components/layout/product-grid';
import { defaultSort, sorting } from 'lib/constants';
import { getSearchProducts, getSalesChannelDetails, getCustomerData } from 'lib/marello';
import Pagination from 'components/pagination';

export const runtime = 'edge';

export const metadata = {
  title: 'Search',
  description: 'Search for products in the store.'
};

const pageSize = 20;

export default async function CatalogPage({
  searchParams
}: {
  searchParams?: { [key: string]: string | string[] | undefined };
}) {
  const { sort, q: searchValue, page } = searchParams as { [key: string]: string };
  const { sortKey, reverse } = sorting.find((item) => item.slug === sort) || defaultSort;
  const searchData = await getSearchProducts({ query: searchValue, page, pageSize });

  if (!searchData) {
    return 'No products found';
  }

  const { products, totalCount } = searchData;
  const salesChannelDetails = await getSalesChannelDetails();
  const customerData = await getCustomerData();
  const discountPercentage = customerData ? JSON.parse(customerData).discountPercentage : 0;

  const { currency } = salesChannelDetails;

  const totalPages = Math.ceil(totalCount / pageSize);

  const resultsText = products.length > 1 ? 'results' : 'result';
  return (
    <>
      {searchValue ? (
        <p className="mb-4 text-2xl">
          {products.length === 0
            ? 'There are no products that match '
            : `Found ${totalCount} ${resultsText} for `}
          <span className="font-bold">&quot;{searchValue}&quot;</span>
        </p>
      ) : null}
      {products.length > 0 ? (
        <>
          <ProductGrid
            products={products}
            currency={currency}
            discount={discountPercentage}
            totalCount={totalCount}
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
