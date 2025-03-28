'use client';
import { ReactNode, Suspense } from 'react';

import { usePathname } from 'next/navigation';

export const runtime = 'edge';

export default async function AccountPage({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  const customerNavigationItems = [
    {
      label: 'Account information',
      href: '/dashboard/customer/info'
    },
    {
      label: 'Orders',
      href: '/dashboard/customer/orders'
    }
  ];

  return (
    <>
      <div className="mx-auto grid max-w-screen-2xl grid-cols-[280px_1fr] gap-x-2 py-16">
        <div className="">
          <h1 className="mb-6 text-3xl font-thin uppercase">My account</h1>
          <ul className="flex flex-col gap-y-4">
            {customerNavigationItems.map((item) => (
              <li key={item.href} className="flex">
                <a
                  className={`flex h-10 w-full items-center rounded px-2 text-xl ${pathname === item.href ? 'font-semibold' : ''}`}
                  href={item.href}
                >
                  {item.label}
                </a>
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
