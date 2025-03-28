import Grid from 'components/grid';
import { GridTileImage } from 'components/grid/tile';
import ProductGridItem from 'components/layout/product-grid-item';
import { Product } from 'lib/marello/types';
import Link from 'next/link';

export default function ProductGridItems({
  products,
  currency,
  viewMode
}: {
  products: Product[];
  currency: string;
  viewMode: string;
}) {
  return (
    <>
      {products.map((product) => (
        <ProductGridItem
          product={product}
          currency={currency}
          viewMode={viewMode}
          key={product.id}
        />
      ))}
    </>
  );
}
