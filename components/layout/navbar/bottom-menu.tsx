'use client';

import { usePathname } from 'next/navigation';
import clsx from 'clsx';
import { Suspense } from 'react';
import MobileMenu from './mobile-menu';
import MegaMenu from './mega-menu';
import Cart from 'components/cart';
import Search from './search';
import { SearchSkeleton } from './search';

export default function BottomMenu({ megaMenuData, cart }: { megaMenuData: any; cart: any }) {
  const pathName = usePathname();

  const isCustomerPortal = pathName.includes('/customer');

  return (
    <>
      <div
        className={clsx(
          'z-40 flex w-full justify-center bg-slate-800',
          !isCustomerPortal ? 'shadow-xs sticky top-0' : 'relative'
        )}
      >
        <div className="flex w-full max-w-screen-2xl flex-wrap items-center justify-between gap-x-4 gap-y-1 px-4 py-2 md:py-0">
          {megaMenuData && megaMenuData.items.length > 0 ? (
            <>
              <MegaMenu menu={megaMenuData} />
              <div className="block flex-none lg:hidden">
                <Suspense fallback={null}>{<MobileMenu menu={megaMenuData} />}</Suspense>
              </div>
            </>
          ) : null}
          <Suspense fallback={<SearchSkeleton />}>
            <Search />
          </Suspense>
          <Cart cart={cart} />
        </div>
      </div>
    </>
  );
}
