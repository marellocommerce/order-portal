import { LayoutGridIcon, ListIcon } from 'lucide-react';
import clsx from 'clsx';
import { Suspense } from 'react';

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
  return (
    <Suspense>
      <div className="flex items-center border-b border-slate-500 px-0 py-2 md:p-4">
        <p className="">
          {'Showing'} <span className="font-bold">{productCount}</span> {'out of'}{' '}
          <span className="font-bold">{totalCount}</span> {'products'}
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
