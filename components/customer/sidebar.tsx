'use client';

import { usePathname } from 'next/navigation';
import Link from 'next/link';
import Menu from 'components/customer/menu.json';

export default function CustomerSidebar() {
  const pathname = usePathname();

  return (
    <div className="hidden md:block">
      <h1 className="mb-6 text-2xl uppercase md:text-3xl">My account</h1>
      <ul className="flex flex-col gap-y-4">
        {Menu.map((item) => (
          <li key={item.href} className="flex">
            <Link
              className={`flex h-10 w-full items-center rounded px-2 text-xl font-light ${
                pathname.includes(item.href) ? 'bg-slate-800 text-white' : ''
              }`}
              href={item.href}
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
