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
        <div className="flex w-full max-w-screen-2xl items-center justify-between px-4 py-2 md:py-0">
          {categories.data.length ? (
            <>
              {/* <ul className="hidden gap-4 text-white md:flex md:items-center">
                {categories.data.map((category: Category) => (
                  <li key={category.attributes.name}>
                    <Link
                      href={`/portal/search/${category.id}`}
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
                          path: `/portal/search/${category.id}`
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
          <Cart cart={cart} />
        </div>
      </div>
    </>
  );
}
