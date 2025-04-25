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
import MegaMenu from './mega-menu';
import MegaMenuData from './mega-menu.json';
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
      <div className="flex w-full flex-wrap justify-center">
        <div className="flex w-full max-w-screen-2xl justify-between px-4 py-2">
          <div className="flex">
            <Link
              href="/portal"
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
            <Cart />
          </div>
        </div>
      </div>
    </nav>
  );
}
