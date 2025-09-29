import { notFound } from 'next/navigation';
import { getInvoiceDetails, getLocale, getSalesChannelDetails } from 'lib/marello';
import Link from 'next/link';
import Price from 'components/price';
import { ChevronLeftIcon } from 'lucide-react';
import clsx from 'clsx';
import { getServerIntl } from 'utils/getServerIntl';
import type { Metadata } from 'next';

export async function generateMetadata(props: {
  params: Promise<{ handle: string }>;
}): Promise<Metadata> {
  const params = await props.params;
  const invoiceDetails = await getInvoiceDetails(params.handle);

  if (!invoiceDetails) return notFound();

  const locale = await getLocale();
  const intl = await getServerIntl(locale);

  return {
    title: intl.formatMessage(
      { id: 'customer.invoice.metaTitle', defaultMessage: 'Invoice #{invoiceNumber}' },
      {
        invoiceNumber: invoiceDetails.invoiceNumber
      }
    )
  };
}

export default async function InvoiceDetails(props: { params: Promise<{ handle: string }> }) {
  const params = await props.params;
  const invoiceDetails = await getInvoiceDetails(params.handle);

  if (!invoiceDetails) return notFound();
  const locale = await getLocale();
  const salesChannelDetails = await getSalesChannelDetails();
  const currency = salesChannelDetails?.currency || 'EUR';
  const intl = await getServerIntl(locale);
  const { invoiceNumber, orderId, invoicedAtDate, dueDate, items, totals, shippingAddress } =
    invoiceDetails;

  const today = new Date();
  const dueDateObj = new Date(dueDate);
  dueDateObj.setHours(0, 0, 0, 0);
  today.setHours(0, 0, 0, 0);

  return (
    <>
      <div className="mx-auto max-w-screen-2xl">
        <div className="relative">
          <Link
            href="/portal/customer/invoices"
            className="absolute bottom-full mb-2 ml-2 font-medium hover:underline md:mb-5"
          >
            <ChevronLeftIcon className="-ml-4 -mt-1 mr-2 inline-block h-4 w-4" />
            {intl.formatMessage({
              id: 'customer.invoice.back',
              defaultMessage: 'Back to invoice overview'
            })}
          </Link>
        </div>
        <div className="grid gap-x-4 border-b border-slate-700 pb-4 md:px-4 md:pb-8 lg:grid-cols-2">
          <div>
            <h2 className="mb-6 text-xl uppercase md:text-2xl">
              {intl.formatMessage({
                id: 'customer.invoice.title',
                defaultMessage: 'Invoice Details'
              })}
            </h2>
            <div className="grid grid-cols-2 gap-x-4 gap-y-1 md:gap-y-2">
              <div className="font-medium">
                {intl.formatMessage({
                  id: 'customer.invoice.number.label',
                  defaultMessage: 'Invoice Number'
                })}
              </div>
              <div>{invoiceNumber}</div>
              <div className="font-medium">
                {intl.formatMessage({
                  id: 'customer.invoice.orderNumber.label',
                  defaultMessage: 'Order Number'
                })}
              </div>
              <div>
                <Link
                  className="text-blue-500 hover:underline"
                  href={`/portal/customer/orders/${orderId}`}
                >
                  {orderId}
                </Link>
              </div>
              <div className="font-medium">
                {intl.formatMessage({
                  id: 'customer.invoice.date.label',
                  defaultMessage: 'Invoice Date'
                })}
              </div>
              <div>
                {new Date(invoicedAtDate).toLocaleDateString('en-US', {
                  month: 'short',
                  day: 'numeric',
                  year: 'numeric'
                })}
              </div>
              <div className="font-medium">
                {intl.formatMessage({
                  id: 'customer.invoice.dueDate.label',
                  defaultMessage: 'Due Date'
                })}
              </div>
              <div
                className={clsx('', {
                  'text-red-500': dueDateObj < today && Number(totals.totalDue) > 0
                })}
              >
                {new Date(dueDate).toLocaleDateString('en-US', {
                  month: 'short',
                  day: 'numeric',
                  year: 'numeric'
                })}
              </div>
              <div className="font-medium">
                {intl.formatMessage({
                  id: 'customer.invoice.shippingAddress.label',
                  defaultMessage: 'Invoice Date'
                })}
              </div>
              <div>
                {shippingAddress.street}, {shippingAddress.postalCode} {shippingAddress.city},{' '}
                {shippingAddress.country}
              </div>
            </div>
          </div>
        </div>
        {items.length > 0 && (
          <div className="mt-4 border-b border-slate-700 pb-8 md:mt-8 md:px-4">
            <h2 className="mb-6 text-xl uppercase md:text-2xl">
              {intl.formatMessage({
                id: 'customer.invoice.items.title',
                defaultMessage: 'Invoice Items'
              })}
            </h2>
            <div className="flex flex-col gap-y-4 md:gap-y-2">
              <div className="hidden w-full grid-cols-[2fr_2fr_1fr_1fr_1fr] gap-x-16 text-left font-medium md:grid">
                <div>
                  {intl.formatMessage({
                    id: 'customer.invoice.items.sku',
                    defaultMessage: 'SKU'
                  })}
                </div>
                <div>
                  {intl.formatMessage({
                    id: 'customer.invoice.items.name',
                    defaultMessage: 'Product Name'
                  })}
                </div>
                <div>
                  {intl.formatMessage({
                    id: 'quantity',
                    defaultMessage: 'Quantity'
                  })}
                </div>
                <div className="text-right">
                  {intl.formatMessage({
                    id: 'pricing.perUnit.label',
                    defaultMessage: 'Price / Unit'
                  })}
                </div>
                <div className="text-right">
                  {intl.formatMessage({
                    id: 'pricing.total.label',
                    defaultMessage: 'Total'
                  })}
                </div>
              </div>

              {items.map((item: any) => (
                <>
                  <div
                    key={item.id}
                    className="grid items-center gap-x-16 gap-y-1 font-light md:grid-cols-[2fr_2fr_1fr_1fr_1fr] md:gap-y-2"
                  >
                    <div className="flex justify-between">
                      <span className="font-medium md:hidden">
                        {intl.formatMessage({
                          id: 'customer.invoice.items.sku',
                          defaultMessage: 'SKU'
                        })}
                      </span>
                      {item.sku}
                    </div>
                    <div className="flex justify-between">
                      <span className="font-medium md:hidden">
                        {intl.formatMessage({
                          id: 'customer.invoice.items.name',
                          defaultMessage: 'Product Name'
                        })}
                      </span>
                      {item.name}
                    </div>
                    <div className="flex justify-between">
                      <span className="font-medium md:hidden">
                        {intl.formatMessage({
                          id: 'quantity',
                          defaultMessage: 'Quantity'
                        })}
                      </span>
                      {item.quantity}
                    </div>
                    <div className="flex justify-between text-right md:justify-end">
                      <span className="font-medium md:hidden">
                        {intl.formatMessage({
                          id: 'pricing.perUnit.label',
                          defaultMessage: 'Price / Unit'
                        })}
                      </span>
                      <Price
                        amount={item?.price}
                        currencyCode={currency}
                        currencyCodeClassName="hidden @[275px]/label:inline"
                      />
                    </div>
                    <div className="flex justify-between text-right font-medium md:justify-end">
                      <span className="font-medium md:hidden">
                        {intl.formatMessage({
                          id: 'pricing.total.label',
                          defaultMessage: 'Total'
                        })}
                      </span>
                      <Price
                        amount={item?.rowTotalInclTax}
                        currencyCode={currency}
                        currencyCodeClassName="hidden @[275px]/label:inline"
                      />
                    </div>
                  </div>
                </>
              ))}
            </div>
          </div>
        )}
        {totals && (
          <div className="mt-8 lg:pr-4">
            <div className="grid w-full grid-cols-[repeat(2,minmax(0,max-content))] justify-end gap-x-8 gap-y-2 text-left">
              <div className="text-right font-medium">
                {intl.formatMessage({
                  id: 'pricing.subtotal.label',
                  defaultMessage: 'Subtotal'
                })}
              </div>
              <div className="text-right">
                <Price
                  amount={totals.subtotal}
                  currencyCode={currency}
                  currencyCodeClassName="hidden @[275px]/label:inline"
                />
              </div>
              <div className="text-right font-medium">
                {intl.formatMessage({
                  id: 'pricing.tax.label',
                  defaultMessage: 'Tax'
                })}
              </div>
              <div className="text-right">
                <Price
                  amount={totals.totalTax}
                  currencyCode={currency}
                  currencyCodeClassName="hidden @[275px]/label:inline"
                />
              </div>
              <div className="text-right font-medium">
                {intl.formatMessage({
                  id: 'pricing.shipping.label',
                  defaultMessage: 'Shipping'
                })}
              </div>
              <div className="text-right">
                <Price
                  amount={totals.shipping ? totals.shipping : 0}
                  currencyCode={currency}
                  currencyCodeClassName="hidden @[275px]/label:inline"
                />
              </div>
              <div className="text-right text-xl font-medium">
                {intl.formatMessage({
                  id: 'pricing.grandTotal.label',
                  defaultMessage: 'Grand Total'
                })}
              </div>
              <div className="text-right text-xl font-medium">
                <Price
                  amount={totals.grandTotal}
                  currencyCode={currency}
                  currencyCodeClassName="hidden @[275px]/label:inline"
                />
              </div>
              <div className="text-right font-medium">
                {intl.formatMessage({
                  id: 'pricing.totalPaid.label',
                  defaultMessage: 'Total Paid'
                })}
              </div>
              <div className="text-right">
                <Price
                  amount={totals.totalPaid ? totals.totalPaid : 0}
                  currencyCode={currency}
                  currencyCodeClassName="hidden @[275px]/label:inline"
                />
              </div>
              <div className="text-right font-medium">
                {intl.formatMessage({
                  id: 'pricing.totalDue.label',
                  defaultMessage: 'Total Due'
                })}
              </div>
              <div
                className={clsx('text-right', {
                  'text-red-500': new Date(dueDate) < new Date() && Number(totals.totalDue) > 0
                })}
              >
                <Price
                  amount={totals.totalDue ? totals.totalDue : 0}
                  currencyCode={currency}
                  currencyCodeClassName="hidden @[275px]/label:inline"
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
