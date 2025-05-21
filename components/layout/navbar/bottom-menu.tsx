'use client';

import Link from 'next/link';
import Image from 'next/image';
import Customer from './customer';
import { usePathname } from 'next/navigation';
import clsx from 'clsx';
import { Suspense } from 'react';
import MobileMenu from './mobile-menu';
import MegaMenu from './mega-menu';
import MegaMenuData from './mega-menu.json';
import Cart from 'components/cart';
import { Categories } from 'lib/marello/types';
import Search from './search';
import { SearchSkeleton } from './search';

export default function BottomMenu({ categories, cart }: { categories: Categories; cart: any }) {
  const pathName = usePathname();

  const isCustomerPortal = pathName.includes('/customer');

  return (
    <>
      <div
        className={clsx(
          'z-40 flex w-full justify-center bg-slate-800',
          !isCustomerPortal ? 'sticky top-0 shadow-sm' : 'relative'
        )}
      >
        <div className="flex w-full max-w-screen-2xl flex-wrap items-center justify-between gap-x-4 gap-y-1 px-4 py-2 md:py-0">
          {categories.data.length ? (
            <>
              {/* <ul className="hidden gap-4 text-white md:flex md:items-center">
                {categories.data.map((category: Category) => (
                  <li key={category.attributes.name}>
                    <Link
                      href={`/portal/catalog/${category.id}`}
                      className="font-medium uppercase text-white"
                    >
                      {category.attributes.name}
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="block flex-none lg:hidden">
                <Suspense fallback={null}>
                  {
                    <MobileMenu
                      menu={categories.data.map((category) => {
                        return {
                          title: category.attributes.name,
                          path: `/portal/catalog/${category.id}`
                        };
                      })}
                    />
                  }
                </Suspense>
              </div> */}
              <MegaMenu menu={MegaMenuData} />
              <div className="block flex-none lg:hidden">
                <Suspense fallback={null}>{<MobileMenu menu={MegaMenuData} />}</Suspense>
              </div>
            </>
          ) : null}
          {/* <div className="hidden justify-end gap-x-4 ml-auto md:flex md:w-1/4"> */}
          <Suspense fallback={<SearchSkeleton />}>
            <Search />
          </Suspense>
          {/* </div> */}
          <Cart cart={cart} />
        </div>
      </div>
    </>
  );
}
