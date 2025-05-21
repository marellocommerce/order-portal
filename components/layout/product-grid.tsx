'use client';
import { Product } from 'lib/marello/types';
import { useState } from 'react';

import Grid from 'components/grid';
import ProductGridItems from 'components/layout/product-grid-items';
import Toolbar from 'components/layout/search/toolbar';

export default function ProductGrid({
  products,
  currency,
  showToolbar = true,
  discount,
  totalCount
}: {
  products: Product[];
  currency: string;
  showToolbar?: boolean;
  discount: number;
  totalCount?: number;
}) {
  const [viewMode, setViewMode] = useState('grid');

  return (
    <>
      {showToolbar ? (
        <Toolbar
          viewMode={viewMode}
          setViewMode={setViewMode}
          totalCount={totalCount}
          productCount={products.length}
        />
      ) : null}
      <Grid className="grid-cols-1 py-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
        <ProductGridItems
          products={products}
          currency={currency}
          viewMode={viewMode}
          discount={discount}
        />
      </Grid>
    </>
  );
}
