'use client';

import Link from 'next/link';
import Image from 'next/image';
import Customer from './customer';
import { usePathname } from 'next/navigation';
import clsx from 'clsx';

export default function TopMenu({
  imagePath,
  salesChannelDetails,
  customerData
}: {
  imagePath?: string;
  salesChannelDetails: any;
  customerData: any;
}) {
  const pathName = usePathname();

  const logo = salesChannelDetails?.logo || null;
  const isCustomerPortal = pathName.includes('/customer');

  return (
    <>
      <div
        className={clsx(
          'flex w-full bg-white',
          isCustomerPortal ? 'sticky top-0 z-50 shadow-sm' : 'relative'
        )}
      >
        <div className="mx-auto flex w-full max-w-screen-2xl justify-between px-4 py-2">
          <div className="flex">
            <Link
              href="/portal"
              className="mr-2 flex w-full items-center justify-center md:w-auto lg:mr-6"
            >
              <Image
                src={logo ? imagePath + logo : '/images/placeholder-logo-black.png'}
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
            <Customer customerData={customerData} />
          </div>
        </div>
      </div>
    </>
  );
}
