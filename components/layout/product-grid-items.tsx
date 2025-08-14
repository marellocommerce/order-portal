import Grid from 'components/grid';
import { GridTileImage } from 'components/grid/tile';
import ProductGridItem from 'components/layout/product-grid-item';
import { Product } from 'lib/marello/types';
import Link from 'next/link';

export default function ProductGridItems({
  products,
  currency,
  viewMode,
  discount,
  collectionId
}: {
  products: Product[];
  currency: string;
  viewMode: string;
  discount: number;
  collectionId?: string;
}) {
  const collectionProductIds = collectionId
    ? products.map((product) => {
        return { id: product.id };
      })
    : [];

  return (
    <>
      {products.map((product) => (
        <ProductGridItem
          product={product}
          currency={currency}
          discount={discount}
          viewMode={viewMode}
          collectionId={collectionId}
          collectionProductIds={collectionProductIds}
          key={product.id}
        />
      ))}
    </>
  );
}
