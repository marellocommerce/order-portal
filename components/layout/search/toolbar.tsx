import { RectangleGroupIcon, ListBulletIcon, Squares2X2Icon } from '@heroicons/react/24/outline';
import clsx from 'clsx';
import { Suspense } from 'react';

export default function Toolbar({
  viewMode,
  setViewMode
}: {
  viewMode: string;
  setViewMode: (mode: string) => void;
}) {
  return (
    <Suspense>
      <div className="flex border-b border-slate-500 p-2">
        <div className="ml-auto">
          <button type="button" className="p-2" onClick={() => setViewMode('grid')}>
            <Squares2X2Icon className={clsx('h-6 text-slate-500 transition-all ease-in-out')} />
          </button>
          <button type="button" className="p-2" onClick={() => setViewMode('list')}>
            <ListBulletIcon className={clsx('h-6 text-slate-500 transition-all ease-in-out')} />
          </button>
        </div>
      </div>
    </Suspense>
  );
}
