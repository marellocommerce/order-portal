'use client';

import { LayoutGridIcon, ListIcon } from 'lucide-react';
import clsx from 'clsx';
import { Suspense } from 'react';
import { useIntl } from 'react-intl';

export default function Toolbar({
  viewMode,
  setViewMode,
  productCount,
  totalCount
}: {
  viewMode: string;
  setViewMode: (mode: string) => void;
  productCount: number;
  totalCount?: number;
}) {
  const intl = useIntl();
  return (
    <Suspense>
      <div className="flex items-center border-b border-slate-500 px-0 py-2 md:p-4">
        <p className="">
          {intl.formatMessage(
            {
              id: 'product.toolbar.productCount',
              defaultMessage: 'Showing <b>{count}</b> out of <b>{total}</b> products'
            },
            {
              count: productCount,
              total: totalCount,
              b: (chunks: any) => <strong className="font-bold">{chunks}</strong>
            }
          )}
        </p>
        <div className="ml-auto flex gap-x-4">
          <button type="button" className="" onClick={() => setViewMode('grid')}>
            <LayoutGridIcon
              className={clsx(
                'h-6 transition-all ease-in-out',
                viewMode === 'grid' ? 'text-blue-500' : 'text-slate-800'
              )}
            />
          </button>
          <button type="button" className="" onClick={() => setViewMode('list')}>
            <ListIcon
              className={clsx(
                'h-6 transition-all ease-in-out',
                viewMode === 'list' ? 'text-blue-500' : 'text-slate-800'
              )}
            />
          </button>
        </div>
      </div>
    </Suspense>
  );
}
