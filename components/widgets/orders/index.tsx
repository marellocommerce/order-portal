import clsx from 'clsx';
import { getCustomerOrdersWidget } from 'lib/marello';
import Card from './card';

export default async function OrdersWidget() {
  const orders = await getCustomerOrdersWidget();

  return <Card items={orders ? orders : []} />;
}
