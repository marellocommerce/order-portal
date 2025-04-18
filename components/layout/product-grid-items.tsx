import Grid from 'components/grid';
import { GridTileImage } from 'components/grid/tile';
import ProductGridItem from 'components/layout/product-grid-item';
import { Product } from 'lib/marello/types';
import Link from 'next/link';

export default function ProductGridItems({
  products,
  currency,
  viewMode,
  discount
}: {
  products: Product[];
  currency: string;
  viewMode: string;
  discount: number;
}) {
  return (
    <>
      {products.map((product) => (
        <ProductGridItem
          product={product}
          currency={currency}
          discount={discount}
          viewMode={viewMode}
          key={product.id}
        />
      ))}
    </>
  );
}
