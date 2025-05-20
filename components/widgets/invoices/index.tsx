import clsx from 'clsx';
import { getInvoicesWidget } from 'lib/marello';
import Card from './card';

export default async function InvoicesWidget() {
  const invoices = await getInvoicesWidget();

  return <Card items={invoices} />;
}
