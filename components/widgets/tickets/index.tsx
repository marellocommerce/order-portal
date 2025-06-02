import clsx from 'clsx';
import { getCustomerTicketsWidget } from 'lib/marello';
import Card from './card';

export default async function TicketsWidget() {
  const tickets = await getCustomerTicketsWidget();

  return <Card items={tickets ? tickets : []} />;
}
