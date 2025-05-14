'use client';

import clsx from 'clsx';
import { Menu } from 'lib/marello/types';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';

const FooterMenuItem = ({ item }: { item: any }) => {
  const pathname = usePathname();
  const [active, setActive] = useState(pathname === item.path);

  useEffect(() => {
    setActive(pathname === item.path);
  }, [pathname, item.path]);

  return (
    <li>
      <Link
        href={item.path}
        className={clsx(
          'block underline-offset-4 hover:text-black hover:underline md:inline-block md:text-sm',
          {
            'text-black': active
          }
        )}
      >
        {item.title}
      </Link>
    </li>
  );
};

export default function FooterMenu({ menu, title }: { menu: any[]; title: string }) {
  if (!menu.length) return null;

  return (
    <nav className="rounded-lg bg-white p-4">
      {title && <h3 className="mb-4 text-xl font-medium">{title}</h3>}
      <ul className="list-inside list-disc">
        {menu.map((item: Menu) => {
          return <FooterMenuItem key={item.title} item={item} />;
        })}
      </ul>
    </nav>
  );
}
