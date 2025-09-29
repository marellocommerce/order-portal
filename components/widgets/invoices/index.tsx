import clsx from 'clsx';
import { getInvoicesWidget, getSalesChannelDetails } from 'lib/marello';
import Card from './card';

export default async function InvoicesWidget() {
  const invoices = await getInvoicesWidget();
  const salesChannelDetails = await getSalesChannelDetails();
  const currency = salesChannelDetails?.currency || 'EUR';

  return <Card items={invoices} currency={currency} />;
}
