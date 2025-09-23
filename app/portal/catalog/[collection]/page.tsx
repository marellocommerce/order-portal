import {
  getCategoryProducts,
  getCategoryDetails,
  getSalesChannelDetails,
  getCustomerData
} from 'lib/marello';
import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { cookies } from 'next/headers';
import ProductGrid from 'components/layout/product-grid';
import { defaultSort, sorting } from 'lib/constants';
import Pagination from 'components/pagination';

export const runtime = 'edge';

const pageSize = 20;

export async function generateMetadata(props: {
  params: Promise<{ collection: string }>;
}): Promise<Metadata> {
  const params = await props.params;
  const categoryDetails = await getCategoryDetails({ collection: params.collection });

  if (!categoryDetails) {
    return notFound();
  }

  const { name } = categoryDetails.attributes;

  return {
    title: name || ''
  };
}

export default async function CategoryPage(props: {
  params: Promise<{ collection: string }>;
  searchParams?: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const searchParams = await props.searchParams;
  const params = await props.params;
  const { page, sort_by, sort_order } = searchParams as { [key: string]: string };

  const categoryDetails = await getCategoryDetails({ collection: params.collection });
  if (!categoryDetails) {
    return notFound();
  }

  const categoryData = await getCategoryProducts({
    collection: params.collection,
    page: page || 1,
    pageSize,
    sortBy: sort_by || 'createdAt',
    sortOrder: sort_order || 'desc'
  });
  const salesChannelDetails = await getSalesChannelDetails();
  const customerData = await getCustomerData();
  const discountPercentage = customerData ? JSON.parse(customerData).discountPercentage : 0;
  const { products, totalCount } = categoryData;
  const cookiesStore = await cookies();
  const initialViewMode = cookiesStore.get('productViewMode')?.value || 'grid';

  const { currency } = salesChannelDetails;

  const { name } = categoryDetails.attributes;
  const totalPages = Math.ceil(totalCount / pageSize);

  return (
    <section>
      {name ? <h1 className="mb-4 text-4xl">{name}</h1> : null}
      {products.length === 0 ? (
        <p className="py-3 text-lg">{`No products found in this collection`}</p>
      ) : (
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
              basePath={`/portal/catalog/` + params.collection}
            />
          ) : null}
        </>
      )}
    </section>
  );
}
