'use client';

import { LayoutGridIcon, LayoutListIcon } from 'lucide-react';
import clsx from 'clsx';
import { Suspense } from 'react';
import { useIntl } from 'react-intl';
import { Sorter } from 'components/product/sorter';
import { useSearchParams } from 'next/navigation';
import Search from './search';

export default function Toolbar({
  viewMode,
  setViewMode,
  totalCount = 0,
  pageSize = 20,
  searchable = false,
  basePath = ''
}: {
  viewMode: string;
  setViewMode: (mode: string) => void;
  totalCount?: number;
  pageSize?: number;
  searchable?: boolean;
  basePath?: string;
}) {
  const intl = useIntl();
  const searchParams = useSearchParams();
  const currentPage = searchParams.get('page')
    ? parseInt(searchParams.get('page') as string, 10)
    : 1;

  return (
    <Suspense>
      <div className="flex flex-wrap items-center gap-2 border-b border-slate-500 px-0 py-2 md:p-4">
        <p className="">
          {intl.formatMessage(
            {
              id: 'product.toolbar.productCount',
              defaultMessage: 'Showing <b>{start}-{end}</b> of <b>{total}</b> products'
            },
            {
              start: (currentPage - 1) * pageSize + 1,
              end: Math.min(currentPage * pageSize, totalCount),
              total: totalCount,
              b: (chunks: any) => <strong className="font-bold">{chunks}</strong>
            }
          )}
        </p>
        <div className="ml-auto flex gap-x-4">
          {/* Disable collection search until API support */}
          {/* {searchable && (
            <Search basePath={basePath} />
          )} */}
          <Sorter />
          <div className="hidden items-center gap-x-2 md:flex">
            <button type="button" className="" onClick={() => setViewMode('list')}>
              <LayoutListIcon
                className={clsx(
                  'h-6 transition-all ease-in-out',
                  viewMode === 'list' ? 'text-blue-500' : 'text-slate-800'
                )}
              />
            </button>
            <button type="button" className="" onClick={() => setViewMode('grid')}>
              <LayoutGridIcon
                className={clsx(
                  'h-6 transition-all ease-in-out',
                  viewMode === 'grid' ? 'text-blue-500' : 'text-slate-800'
                )}
              />
            </button>
          </div>
        </div>
      </div>
    </Suspense>
  );
}
