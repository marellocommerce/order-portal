'use client';
import { Product } from 'lib/marello/types';
import { useState } from 'react';

import Grid from 'components/grid';
import ProductGridItems from 'components/layout/product-grid-items';
import Toolbar from 'components/layout/search/toolbar';

export default function ProductGrid({
  products,
  currency
}: {
  products: Product[];
  currency: string;
}) {
  const [viewMode, setViewMode] = useState('grid');

  return (
    <>
      <Toolbar viewMode={viewMode} setViewMode={setViewMode} />
      <Grid className="grid-cols-1 py-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
        <ProductGridItems products={products} currency={currency} viewMode={viewMode} />
      </Grid>
    </>
  );
}
