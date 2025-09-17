import FooterMenu from 'components/layout/footer-menu';
import {
  getCustomerData,
  getSalesRepresentative,
  getSalesChannelData,
  getLocale
} from 'lib/marello';
import { Suspense } from 'react';
import SalesRepresentative from './sales-representative';
import { PageKey } from 'lib/marello/types';
import { getServerIntl } from 'utils/getServerIntl';

const { COMPANY_NAME, SITE_NAME } = process.env;

export default async function Footer() {
  const currentYear = new Date().getFullYear();
  const copyrightDate = 2023 + (currentYear > 2023 ? `-${currentYear}` : '');
  const skeleton = 'w-full h-6 animate-pulse rounded-sm bg-neutral-200';
  const locale = await getLocale();
  const intl = await getServerIntl(locale);
  const copyrightName = COMPANY_NAME || SITE_NAME || '';
  const customerDataJson = await getCustomerData();
  const customerData = customerDataJson ? JSON.parse(customerDataJson) : null;
  const companyId = customerData?.companyId;
  const salesChannelData = await getSalesChannelData();
  const { portal_configuration } = salesChannelData || {};
  const { content_setup } = portal_configuration || {};
  const { pages } = content_setup || {};

  const salesRepresentativeData = await getSalesRepresentative(companyId);

  const menu = [
    {
      title: intl.formatMessage({
        id: 'footer.menu.quick_links.items.orders',
        defaultMessage: 'My Orders'
      }),
      path: '/portal/customer/orders'
    },
    {
      title: intl.formatMessage({
        id: 'footer.menu.quick_links.items.account_info',
        defaultMessage: 'My Account Information'
      }),
      path: '/portal/customer/info'
    },
    {
      title: intl.formatMessage({
        id: 'footer.menu.quick_links.items.contact',
        defaultMessage: 'Contact Us'
      }),
      path: '/portal/contact'
    }
  ];

  const infoMenuMap = {
    about_us: {
      title: intl.formatMessage({
        id: 'footer.menu.information.items.about_us',
        defaultMessage: 'About'
      }),
      path: '/portal/about-us'
    },
    customer_service: {
      title: intl.formatMessage({
        id: 'footer.menu.information.items.customer_service',
        defaultMessage: 'Customer Service'
      }),
      path: '/portal/customer-service'
    },
    general_conditions: {
      title: intl.formatMessage({
        id: 'footer.menu.information.items.general_conditions',
        defaultMessage: 'General Conditions'
      }),
      path: '/portal/general-conditions'
    },
    privacy_policy: {
      title: intl.formatMessage({
        id: 'footer.menu.information.items.privacy_policy',
        defaultMessage: 'Privacy Policy'
      }),
      path: '/portal/privacy-policy'
    }
  };

  const infoMenu = (Object.keys(pages) as PageKey[])
    .filter((key) => pages[key])
    .filter((key) => salesChannelData[`portal_page_${key}`])
    .map((key) => infoMenuMap[key]);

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
          <FooterMenu
            menu={menu}
            title={intl.formatMessage({ id: 'footer.menu.quick_links.title' })}
          />
          <FooterMenu
            menu={infoMenu}
            title={intl.formatMessage({ id: 'footer.menu.information.title' })}
          />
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
