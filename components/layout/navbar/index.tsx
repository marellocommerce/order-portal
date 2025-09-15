import { getCustomerData, getMegaMenu } from 'lib/marello';
import { getSalesChannelDetails } from 'lib/marello';
import TopMenu from './top-menu';
import BottomMenu from './bottom-menu';
import { cookies } from 'next/headers';
const { MARELLO_STORE_DOMAIN } = process.env;

export default async function Navbar() {
  const MegaMenuData = await getMegaMenu();
  const salesChannelDetails = await getSalesChannelDetails();
  const cart = await (await cookies()).get('cart')?.value;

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
