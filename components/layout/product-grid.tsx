'use client';
import { Product } from 'lib/marello/types';
import { useState, useEffect } from 'react';

import Grid from 'components/grid';
import ProductGridItems from 'components/layout/product-grid-items';
import Toolbar from 'components/layout/search/toolbar';
import clsx from 'clsx';

export default function ProductGrid({
  products,
  currency,
  showToolbar = true,
  discount,
  totalCount,
  columns,
  initialViewMode = 'grid',
  collectionId = '',
  searchable = false,
  basePath = ''
}: {
  products: Product[];
  currency: string;
  showToolbar?: boolean;
  discount: number;
  totalCount?: number;
  columns?: number;
  initialViewMode?: string;
  collectionId?: string;
  searchable?: boolean;
  basePath?: string;
}) {
  const [viewMode, setViewMode] = useState<string>(initialViewMode);

  useEffect(() => {
    document.cookie = `productViewMode=${viewMode}; path=/; max-age=31536000`; // 1 year
  }, [viewMode]);

  return (
    <>
      {showToolbar ? (
        <Toolbar
          viewMode={viewMode}
          setViewMode={setViewMode}
          totalCount={totalCount}
          pageSize={20}
          searchable={searchable}
          basePath={basePath}
        />
      ) : null}
      <Grid
        className={clsx(
          'grid-cols-1 py-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4',
          columns === 4 ? 'xl:grid-cols-4' : columns === 3 ? 'xl:grid-cols-3' : 'xl:grid-cols-5'
        )}
      >
        <ProductGridItems
          products={products}
          currency={currency}
          viewMode={viewMode}
          discount={discount}
          collectionId={collectionId}
          columns={columns || 5}
        />
      </Grid>
    </>
  );
}
