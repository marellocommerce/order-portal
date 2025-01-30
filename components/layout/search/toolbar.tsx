import { RectangleGroupIcon, ListBulletIcon } from '@heroicons/react/24/outline';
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
      <div className="flex bg-slate-500 p-2">
        <div className="ml-auto">
          <button type="button" className="p-2" onClick={() => setViewMode('grid')}>
            <RectangleGroupIcon
              className={clsx('h-6 text-white transition-all ease-in-out', {
                'stroke-2': viewMode === 'grid'
              })}
            />
          </button>
          <button type="button" className="p-2" onClick={() => setViewMode('list')}>
            <ListBulletIcon
              className={clsx('h-6 text-white transition-all ease-in-out', {
                'stroke-2': viewMode === 'list'
              })}
            />
          </button>
        </div>
      </div>
    </Suspense>
  );
}
