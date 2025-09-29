'use client';

import Price from 'components/price';
import clsx from 'clsx';
import Link from 'next/link';
import { ChevronRightIcon } from 'lucide-react';
import { useIntl } from 'react-intl';

export default function Invoices({
  currency,
  invoices,
  completed,
  hasOpenInvoices
}: {
  currency: string;
  invoices: any[];
  completed?: boolean;
  hasOpenInvoices?: boolean;
}) {
  const intl = useIntl();
  return (
    <div
      className={clsx('md:px-4', {
        'mt-4 border-t border-slate-700 pt-4 md:mt-8 md:pt-8': completed && hasOpenInvoices
      })}
    >
      <h2 className="mb-4 text-2xl uppercase">
        {completed
          ? intl.formatMessage({ id: 'customer.invoices.completed', defaultMessage: 'Completed' })
          : intl.formatMessage({ id: 'customer.invoices.open', defaultMessage: 'Open' })}
      </h2>
      <div className="flex w-full flex-col gap-y-4 md:gap-y-2">
        <div className="hidden grid-cols-[1fr_1fr_1fr_1fr_0.75fr_0.75fr_0.75fr_128px] gap-x-6 font-medium md:grid">
          <div>
            {intl.formatMessage({
              id: 'customer.invoices.items.number',
              defaultMessage: 'Invoice Number'
            })}
          </div>
          <div>
            {intl.formatMessage({
              id: 'customer.invoices.items.orderNumber',
              defaultMessage: 'Order Number'
            })}
          </div>
          <div>
            {intl.formatMessage({
              id: 'customer.invoices.items.date',
              defaultMessage: 'Invoice Date'
            })}
          </div>
          <div>
            {intl.formatMessage({
              id: 'customer.invoices.items.dueDate',
              defaultMessage: 'Due Date'
            })}
          </div>
          <div className="text-right">
            {intl.formatMessage({ id: 'pricing.total.label', defaultMessage: 'Total' })}
          </div>
          <div className="text-right">
            {intl.formatMessage({ id: 'pricing.paid.label', defaultMessage: 'Paid' })}
          </div>
          <div className="text-right">
            {intl.formatMessage({ id: 'pricing.due.label', defaultMessage: 'Due' })}
          </div>
          <div className="sr-only">
            {intl.formatMessage({ id: 'customer.invoices.items.view', defaultMessage: 'View' })}
          </div>
        </div>
        {invoices.map((invoice: any) => {
          const invoiceDate = new Date(invoice?.attributes?.invoicedAt);
          const invoiceDueDate = new Date(invoice?.attributes?.invoiceDueDate);
          const invoiceTotal = invoice?.attributes?.grandTotal;
          const invoiceTotalPaid = invoice?.attributes?.totalPaid;
          const invoiceTotalDue = invoice?.attributes?.totalDue;
          const orderId = invoice?.relationships?.order?.data?.id;
          const today = new Date();

          invoiceDueDate.setHours(0, 0, 0, 0);
          today.setHours(0, 0, 0, 0);

          return (
            <div
              key={invoice.id}
              className="relative grid items-center gap-x-6 gap-y-1 pr-8 md:grid-cols-[1fr_1fr_1fr_1fr_0.75fr_0.75fr_0.75fr_128px] md:pr-0"
            >
              <div className="flex justify-between">
                <span className="font-medium md:hidden">
                  {intl.formatMessage({
                    id: 'customer.invoices.items.number',
                    defaultMessage: 'Invoice Number'
                  })}
                </span>
                {invoice?.attributes?.invoiceNumber}
              </div>
              <div className="flex justify-between">
                <span className="font-medium md:hidden">
                  {intl.formatMessage({
                    id: 'customer.invoices.items.orderNumber',
                    defaultMessage: 'Order Number'
                  })}
                </span>
                <Link
                  className="text-blue-500 hover:underline"
                  href={`/portal/customer/orders/${orderId}`}
                >
                  {orderId}
                </Link>
              </div>
              <div className="flex justify-between">
                <span className="font-medium md:hidden">
                  {intl.formatMessage({
                    id: 'customer.invoices.items.date',
                    defaultMessage: 'Invoice Date'
                  })}
                </span>
                {invoiceDate.toLocaleDateString('en-US', {
                  month: 'short',
                  day: 'numeric',
                  year: 'numeric'
                })}
              </div>
              <div className="flex justify-between">
                <span className="font-medium md:hidden">
                  {intl.formatMessage({
                    id: 'customer.invoices.items.dueDate',
                    defaultMessage: 'Due Date'
                  })}
                </span>
                <span
                  className={clsx('', {
                    'text-red-500': invoiceDueDate < today && !completed
                  })}
                >
                  {invoiceDueDate.toLocaleDateString('en-US', {
                    month: 'short',
                    day: 'numeric',
                    year: 'numeric'
                  })}
                </span>
              </div>
              <div className="flex justify-between md:justify-end">
                <span className="font-medium md:hidden">
                  {intl.formatMessage({ id: 'pricing.total.label', defaultMessage: 'Total' })}
                </span>
                {invoiceTotal && (
                  <Price amount={invoiceTotal} currencyCode={currency} className="text-right" />
                )}
              </div>
              <div className="flex justify-between md:justify-end">
                <span className="font-medium md:hidden">
                  {intl.formatMessage({ id: 'pricing.paid.label', defaultMessage: 'Paid' })}
                </span>
                {invoiceTotalPaid && (
                  <Price amount={invoiceTotalPaid} currencyCode={currency} className="text-right" />
                )}
              </div>
              <div className="flex justify-between md:justify-end">
                <span className="font-medium md:hidden">
                  {intl.formatMessage({ id: 'pricing.due.label', defaultMessage: 'Due' })}
                </span>
                <span
                  className={clsx('', {
                    'text-red-500': invoiceTotalDue > 0 && !completed
                  })}
                >
                  {invoiceTotalDue && (
                    <Price
                      amount={invoiceTotalDue}
                      currencyCode={currency}
                      className="text-right font-medium"
                    />
                  )}
                </span>
              </div>
              <Link
                className="md:btn md:btn-secondary absolute right-0 top-0 md:static md:w-full"
                href={`/portal/customer/invoices/${invoice.id}`}
              >
                <ChevronRightIcon className="h-6 w-6 md:hidden" />
                <span className="hidden md:block">
                  {intl.formatMessage({
                    id: 'customer.invoices.items.view',
                    defaultMessage: 'View'
                  })}
                </span>
              </Link>
            </div>
          );
        })}
      </div>
    </div>
  );
}
