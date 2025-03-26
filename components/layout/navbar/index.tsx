import Cart from 'components/cart';
import OpenCart from 'components/cart/open-cart';
import LogoSquare from 'components/logo-square';
import { getCategories } from 'lib/marello';
import { Categories, Category } from 'lib/marello/types';
import Link from 'next/link';
import { Suspense } from 'react';
import { getSalesChannelDetails } from 'lib/marello';
import Image from 'next/image';
import Customer from './customer';
import MobileMenu from './mobile-menu';
import Search, { SearchSkeleton } from './search';
const { SITE_NAME, MARELLO_STORE_DOMAIN } = process.env;

export default async function Navbar() {
  // const menu = await getMenu('next-js-frontend-header-menu');
  const categories: Categories = await getCategories();
  const salesChannelDetails = await getSalesChannelDetails();

  if (!categories || !categories.data.length) {
    return null;
  }

  const { logo } = salesChannelDetails;

  return (
    <nav className="relative mx-auto flex items-center justify-center">
      <div className="block flex-none md:hidden">
        <Suspense fallback={null}>{/* <MobileMenu menu={menu} /> */}</Suspense>
      </div>
      <div className="flex w-full flex-wrap justify-center">
        <div className="flex w-full max-w-screen-2xl justify-between py-2">
          <div className="flex">
            <Link
              href="/dashboard"
              className="mr-2 flex w-full items-center justify-center md:w-auto lg:mr-6"
            >
              <Image
                src={logo ? MARELLO_STORE_DOMAIN + logo : '/images/placeholder-logo-black.png'}
                width={0}
                height={0}
                sizes="100vw"
                style={{ width: '100%', height: 'auto' }} // optional
                alt="Logo"
                className="max-h-10 w-auto"
                priority
              />
            </Link>
          </div>
          {/* Disable search until proper implementation */}
          {/* <div className="hidden justify-center md:flex md:w-1/3">
            <Suspense fallback={<SearchSkeleton />}>
              <Search />
            </Suspense>
          </div> */}
          <div className="flex justify-end gap-x-4">
            <Customer />
          </div>
        </div>
        <div className="flex w-full justify-center bg-slate-800">
          <div className="flex w-full max-w-screen-2xl justify-between py-2">
            {categories.data.length ? (
              <ul className="hidden gap-6 text-white md:flex md:items-center">
                {categories.data.map((category: Category) => (
                  <li key={category.attributes.name}>
                    <Link
                      href={`/dashboard/search/${category.id}`}
                      className="font-medium uppercase text-white underline-offset-4 hover:underline"
                    >
                      {category.attributes.name}
                    </Link>
                  </li>
                ))}
              </ul>
            ) : null}
            <Suspense fallback={<OpenCart />}>
              <Cart />
            </Suspense>
          </div>
        </div>
      </div>
    </nav>
  );
}
