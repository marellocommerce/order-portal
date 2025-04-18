'use client';
import { ReactNode, Suspense } from 'react';

import { usePathname } from 'next/navigation';
import Link from 'next/link';

export const runtime = 'edge';

export default async function AccountPage({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  const customerNavigationItems = [
    {
      label: 'My Profile',
      href: '/dashboard/customer/info'
    },
    {
      label: 'Orders',
      href: '/dashboard/customer/orders'
    },
    {
      label: 'Shopping Lists',
      href: '/dashboard/customer/shoppinglists'
    }
  ];

  return (
    <>
      <div className="mx-auto grid max-w-screen-2xl grid-cols-[1fr_5fr] gap-x-6 py-16">
        <div className="">
          <h1 className="mb-6 text-3xl font-thin uppercase">My account</h1>
          <ul className="flex flex-col gap-y-4">
            {customerNavigationItems.map((item) => (
              <li key={item.href} className="flex">
                <Link
                  className={`flex h-10 w-full items-center rounded px-2 text-xl ${pathname.includes(item.href) ? 'bg-slate-700 text-white' : ''}`}
                  href={item.href}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <Suspense>
          <div>{children}</div>
        </Suspense>
      </div>
    </>
  );
}
