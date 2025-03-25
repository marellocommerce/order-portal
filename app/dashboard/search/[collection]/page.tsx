import {
  getCollectionProducts,
  getCategoryDetails,
  getSalesChannelDetails,
  getCustomerData
} from 'lib/marello';
import { Metadata } from 'next';
import { notFound } from 'next/navigation';
// import { useState } from 'react';

import ProductGrid from 'components/layout/product-grid';
import { defaultSort, sorting } from 'lib/constants';

export const runtime = 'edge';

// export async function generateMetadata({
//   params
// }: {
//   params: { collection: string };
// }): Promise<Metadata> {
//   const collection = await getCollection(params.collection);

//   if (!collection) return notFound();

//   return {
//     title: collection.seo?.title || collection.title,
//     description:
//       collection.seo?.description || collection.description || `${collection.title} products`
//   };
// }

export default async function CategoryPage({
  params,
  searchParams
}: {
  params: { collection: string };
  searchParams?: { [key: string]: string | string[] | undefined };
}) {
  const { sort } = searchParams as { [key: string]: string };
  // const { sortKey, reverse } = sorting.find((item) => item.slug === sort) || defaultSort;
  // const [viewMode, setViewMode] = useState('grid');
  const products = await getCollectionProducts({ collection: params.collection });
  const categoryDetails = await getCategoryDetails({ collection: params.collection });
  const salesChannelDetails = await getSalesChannelDetails();
  const customerDataJson = await getCustomerData();
  const customerData = customerDataJson ? JSON.parse(customerDataJson) : '';

  const { currency } = salesChannelDetails;
  const discount = customerData ? customerData.discount : 0;

  const { name, description } = categoryDetails.attributes;

  return (
    <section>
      {name ? <h1 className="mb-4 text-4xl font-thin">{name}</h1> : null}
      {products.length === 0 ? (
        <p className="py-3 text-lg">{`No products found in this collection`}</p>
      ) : (
        <ProductGrid products={products} currency={currency} discount={discount} />
      )}
    </section>
  );
}
