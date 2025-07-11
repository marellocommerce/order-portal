import Cart from 'components/cart';
import OpenCart from 'components/cart/open-cart';
import LogoSquare from 'components/logo-square';
import { getCategories, getCustomerData, getMegaMenu } from 'lib/marello';
import { Categories, Category } from 'lib/marello/types';
import Link from 'next/link';
import { Suspense } from 'react';
import { getSalesChannelDetails } from 'lib/marello';
import Image from 'next/image';
import Customer from './customer';
import Search, { SearchSkeleton } from './search';
import TopMenu from './top-menu';
import BottomMenu from './bottom-menu';
import { cookies } from 'next/headers';
const { SITE_NAME, MARELLO_STORE_DOMAIN } = process.env;

export default async function Navbar() {
  // const menu = await getMenu('next-js-frontend-header-menu');
  const categories: Categories = await getCategories();
  const MegaMenuData = await getMegaMenu();
  const salesChannelDetails = await getSalesChannelDetails();
  const cart = await (await cookies()).get('cart')?.value;
  if (!categories || !categories.data.length) {
    return null;
  }

  const customerData = await getCustomerData();

  const customer = customerData ? JSON.parse(customerData) : null;

  return (
    <>
      <TopMenu
        salesChannelDetails={salesChannelDetails}
        imagePath={MARELLO_STORE_DOMAIN}
        customerData={customer}
      />
      <BottomMenu megaMenuData={MegaMenuData} cart={cart} />
    </>
  );
}
