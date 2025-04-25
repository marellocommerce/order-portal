'use client';
import { ReactNode, Suspense } from 'react';

import { usePathname } from 'next/navigation';
import Link from 'next/link';
import Menu from 'components/customer/menu.json';

export default async function AccountPage({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  return (
    <>
      <div className="mx-auto grid max-w-screen-2xl gap-6 px-4 py-8 md:grid-cols-[1fr_2fr] md:py-16 lg:grid-cols-[1fr_3.5fr] xl:grid-cols-[1fr_5fr]">
        <div className="hidden md:block">
          <h1 className="mb-6 text-2xl font-thin uppercase md:text-3xl">My account</h1>
          <ul className="flex flex-col gap-y-4">
            {Menu.map((item) => (
              <li key={item.href} className="flex">
                <Link
                  className={`flex h-10 w-full items-center rounded px-2 text-xl font-light ${pathname.includes(item.href) ? 'bg-slate-800 text-white' : ''}`}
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
