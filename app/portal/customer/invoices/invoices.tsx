import Price from 'components/price';
import clsx from 'clsx';
import Link from 'next/link';
import { ChevronRightIcon } from 'lucide-react';

export default function Invoices({
  invoices,
  completed,
  hasOpenInvoices
}: {
  invoices: any[];
  completed?: boolean;
  hasOpenInvoices?: boolean;
}) {
  return (
    <div
      className={clsx('md:px-4', {
        'mt-4 border-t border-slate-700 pt-4 md:mt-8 md:pt-8': completed && hasOpenInvoices
      })}
    >
      <h2 className="mb-4 text-2xl uppercase">{completed ? 'Completed' : 'Open'}</h2>
      <div className="flex w-full flex-col gap-y-4 md:gap-y-2">
        <div className="hidden grid-cols-[1fr_1fr_1fr_1fr_0.75fr_0.75fr_0.75fr_128px] gap-x-6 font-medium md:grid">
          <div>Invoice number</div>
          <div>Order Number</div>
          <div>Invoice date</div>
          <div>Invoice due</div>
          <div className="text-right">Total</div>
          <div className="text-right">Total paid</div>
          <div className="text-right">Total due</div>
          <div className="sr-only">View</div>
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
                <span className="font-medium md:hidden">Invoice number</span>
                {invoice?.attributes?.invoiceNumber}
              </div>
              <div className="flex justify-between">
                <span className="font-medium md:hidden">Order number</span>
                <Link
                  className="text-blue-500 hover:underline"
                  href={`/portal/customer/orders/${orderId}`}
                >
                  {orderId}
                </Link>
              </div>
              <div className="flex justify-between">
                <span className="font-medium md:hidden">Invoice date</span>
                {invoiceDate.toLocaleDateString('en-US', {
                  month: 'short',
                  day: 'numeric',
                  year: 'numeric'
                })}
              </div>
              <div className="flex justify-between">
                <span className="font-medium md:hidden">Invoice due</span>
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
                <span className="font-medium md:hidden">Total</span>
                {invoiceTotal && (
                  <Price amount={invoiceTotal} currencyCode="EUR" className="text-right" />
                )}
              </div>
              <div className="flex justify-between md:justify-end">
                <span className="font-medium md:hidden">Total paid</span>
                {invoiceTotalPaid && (
                  <Price amount={invoiceTotalPaid} currencyCode="EUR" className="text-right" />
                )}
              </div>
              <div className="flex justify-between md:justify-end">
                <span className="font-medium md:hidden">Total due</span>
                <span
                  className={clsx('', {
                    'text-red-500': invoiceTotalDue > 0 && !completed
                  })}
                >
                  {invoiceTotalDue && (
                    <Price
                      amount={invoiceTotalDue}
                      currencyCode="EUR"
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
                <span className="hidden md:block">View</span>
              </Link>
            </div>
          );
        })}
      </div>
    </div>
  );
}
