import Link from 'next/link';

import FooterMenu from 'components/layout/footer-menu';
import LogoSquare from 'components/logo-square';
import { getCustomerData, getSalesRepresentative } from 'lib/marello';
import { Suspense } from 'react';
import SalesRepresentative from './sales-representative';

const { COMPANY_NAME, SITE_NAME } = process.env;

export default async function Footer() {
  const currentYear = new Date().getFullYear();
  const copyrightDate = 2023 + (currentYear > 2023 ? `-${currentYear}` : '');
  const skeleton = 'w-full h-6 animate-pulse rounded bg-neutral-200';
  // const menu = await getMenu('next-js-frontend-footer-menu');
  const copyrightName = COMPANY_NAME || SITE_NAME || '';
  const customerDataJson = await getCustomerData();
  const customerData = customerDataJson ? JSON.parse(customerDataJson) : null;
  const companyId = customerData?.companyId;

  const salesRepresentativeData = await getSalesRepresentative(companyId);

  const menu = [
    {
      title: 'My Orders',
      path: '/portal/customer/orders'
    },
    {
      title: 'My Account information',
      path: '/portal/customer/info'
    },
    {
      title: 'Contact Us',
      path: '/portal/contact'
    }
  ];

  const infoMenu = [
    {
      title: 'About',
      path: '/'
    },
    {
      title: 'Customer Service',
      path: '/'
    },
    {
      title: 'Privacy Policy',
      path: '/'
    },
    {
      title: 'Orders and Returns',
      path: '/'
    }
  ];

  return (
    <footer className="bg-slate-100 text-sm">
      <div className="mx-auto grid w-full max-w-screen-2xl flex-col gap-6 gap-x-8 px-4 py-12 text-sm md:grid-cols-3 md:flex-row">
        <Suspense
          fallback={
            <div className="flex h-[188px] w-[200px] flex-col gap-2">
              <div className={skeleton} />
              <div className={skeleton} />
              <div className={skeleton} />
              <div className={skeleton} />
              <div className={skeleton} />
              <div className={skeleton} />
            </div>
          }
        >
          <FooterMenu menu={menu} title={'Quick Links'} />
          <FooterMenu menu={infoMenu} title={'Information'} />
          <SalesRepresentative salesRep={salesRepresentativeData} />
        </Suspense>
      </div>
      <div className="bg-white py-4">
        <div className="mx-auto flex w-full max-w-screen-2xl flex-col items-center gap-1 px-4 md:flex-row md:gap-0 md:px-4 min-[1320px]:px-0">
          <p>
            &copy; {copyrightDate} {copyrightName}
            {copyrightName.length && !copyrightName.endsWith('.') ? '.' : ''} All rights reserved.
          </p>
          {/* <hr className="mx-4 hidden h-4 w-[1px] border-l border-neutral-400 md:inline-block" /> */}
        </div>
      </div>
    </footer>
  );
}
