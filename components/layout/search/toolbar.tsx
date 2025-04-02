import { RectangleGroupIcon, ListBulletIcon, Squares2X2Icon } from '@heroicons/react/24/outline';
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
      <div className="flex items-center border-b border-slate-500 p-4">
        <span className="font-semibold uppercase">{productCount} products</span>
        <div className="ml-auto flex gap-x-4">
          <button type="button" className="" onClick={() => setViewMode('grid')}>
            <Squares2X2Icon className={clsx('h-6 text-slate-800 transition-all ease-in-out')} />
          </button>
          <button type="button" className="" onClick={() => setViewMode('list')}>
            <ListBulletIcon className={clsx('h-6 text-slate-800 transition-all ease-in-out')} />
          </button>
        </div>
      </div>
    </Suspense>
  );
}
