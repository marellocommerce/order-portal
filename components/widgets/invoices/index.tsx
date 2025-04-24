import clsx from 'clsx';
import { getCartsForCustomer } from 'lib/marello';
import Card from './card';

export default async function InvoicesWidget() {
  const invoices = [
    {
      id: '1',
      label: '2500367',
      date: '2024-02-04',
      total: '12456.78'
    }
  ];

  return <Card items={invoices} />;
}
