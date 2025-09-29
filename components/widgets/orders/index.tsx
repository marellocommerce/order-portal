import clsx from 'clsx';
import { getCustomerOrdersWidget, getSalesChannelDetails } from 'lib/marello';
import Card from './card';

export default async function OrdersWidget() {
  const orders = await getCustomerOrdersWidget();
  const salesChannelDetails = await getSalesChannelDetails();
  const currency = salesChannelDetails?.currency || 'EUR';

  return <Card items={orders ? orders : []} currency={currency} />;
}
