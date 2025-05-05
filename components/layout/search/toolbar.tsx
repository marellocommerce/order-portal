import { LayoutGridIcon, ListIcon } from 'lucide-react';
import clsx from 'clsx';
import { Suspense } from 'react';

export default function Toolbar({
  viewMode,
  setViewMode,
  productCount
}: {
  viewMode: string;
  setViewMode: (mode: string) => void;
  productCount: number;
}) {
  return (
    <Suspense>
      <div className="flex items-center border-b border-slate-500 px-0 py-2 md:p-4">
        <span className="font-semibold uppercase">{productCount} products</span>
        <div className="ml-auto hidden gap-x-4 md:flex">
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
