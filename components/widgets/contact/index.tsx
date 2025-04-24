import clsx from 'clsx';
import { getTicketCategories, getCustomerData } from 'lib/marello';
import { TicketCategory } from 'lib/marello/types';
import Card from './card';

export default async function ContactWidget() {
  const ticketCategories: TicketCategory[] = await getTicketCategories();
  const customerDataJSON = await getCustomerData();
  const customerData = customerDataJSON ? JSON.parse(customerDataJSON) : null;

  if (!ticketCategories || ticketCategories.length === 0) {
    return null;
  }

  return <Card items={ticketCategories} customerData={customerData} />;
}
