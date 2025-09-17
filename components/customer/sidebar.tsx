'use client';

import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { useIntl } from 'react-intl';

export default function CustomerSidebar() {
  const intl = useIntl();
  const pathname = usePathname();
  const menu = [
    {
      label: intl.formatMessage({
        id: 'customer.menu.dashboard.label',
        defaultMessage: 'Dashboard'
      }),
      href: '/portal/customer/dashboard'
    },
    {
      label: intl.formatMessage({
        id: 'customer.menu.profile.label',
        defaultMessage: 'My Profile'
      }),
      href: '/portal/customer/info'
    },
    {
      label: intl.formatMessage({
        id: 'customer.menu.addressBook.label',
        defaultMessage: 'Address book'
      }),
      href: '/portal/customer/addressbook'
    },
    {
      label: intl.formatMessage({
        id: 'customer.menu.users.label',
        defaultMessage: 'Users'
      }),
      href: '/portal/customer/users'
    },
    {
      label: intl.formatMessage({
        id: 'customer.menu.tickets.label',
        defaultMessage: 'Tickets'
      }),
      href: '/portal/customer/tickets'
    },
    {
      label: intl.formatMessage({
        id: 'customer.menu.shoppingLists.label',
        defaultMessage: 'Shopping Lists'
      }),
      href: '/portal/customer/shoppinglists'
    },
    {
      label: intl.formatMessage({
        id: 'customer.menu.orders.label',
        defaultMessage: 'Orders'
      }),
      href: '/portal/customer/orders'
    },
    {
      label: intl.formatMessage({
        id: 'customer.menu.orderedProducts.label',
        defaultMessage: 'Ordered products'
      }),
      href: '/portal/customer/ordered-products'
    },
    {
      label: intl.formatMessage({
        id: 'customer.menu.invoices.label',
        defaultMessage: 'Invoices'
      }),
      href: '/portal/customer/invoices'
    },
    {
      label: intl.formatMessage({
        id: 'customer.menu.collections.label',
        defaultMessage: 'Collections'
      }),
      href: '/portal/customer/collections'
    }
  ];

  return (
    <div className="hidden md:block">
      <h1 className="mb-6 text-2xl uppercase md:text-3xl">
        {intl.formatMessage({ id: 'customer.myAccount.title', defaultMessage: 'My Account' })}
      </h1>
      <ul className="flex flex-col gap-y-4">
        {menu.map((item) => (
          <li key={item.href} className="flex">
            <Link
              className={`flex h-10 w-full items-center rounded-sm px-2 text-xl font-light ${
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
