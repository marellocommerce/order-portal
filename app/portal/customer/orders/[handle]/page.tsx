import { notFound } from 'next/navigation';
import { getOrderDetails, getLocale, getCustomerData, getSalesChannelDetails } from 'lib/marello';
import Link from 'next/link';
import Price from 'components/price';
import { ChevronLeftIcon } from 'lucide-react';
import { getServerIntl } from 'utils/getServerIntl';
import type { Metadata } from 'next';
import CreateTicket from 'components/customer/orders/create-ticket';

export async function generateMetadata(props: {
  params: Promise<{ handle: string }>;
}): Promise<Metadata> {
  const params = await props.params;
  const orderDetails = await getOrderDetails(params.handle);

  if (!orderDetails) return notFound();

  const locale = await getLocale();
  const intl = await getServerIntl(locale);

  return {
    title: intl.formatMessage(
      { id: 'customer.order.metaTitle', defaultMessage: 'Order #{orderNumber}' },
      {
        orderNumber: orderDetails.orderNumber
      }
    )
  };
}

export default async function OrderDetails(props: { params: Promise<{ handle: string }> }) {
  const params = await props.params;
  const orderDetails = await getOrderDetails(params.handle);
  const customerDataString = await getCustomerData();
  const customerData = customerDataString ? JSON.parse(customerDataString) : null;

  if (!orderDetails) return notFound();

  const locale = await getLocale();
  const intl = await getServerIntl(locale);
  const salesChannelDetails = await getSalesChannelDetails();
  const currency = salesChannelDetails?.currency || 'EUR';

  const { orderNumber, purchaseDate, orderStatus, items, totals, shippingAddress } = orderDetails;

  return (
    <div className="mx-auto max-w-screen-2xl">
      <div className="relative">
        <Link
          href="/portal/customer/orders"
          className="absolute bottom-full mb-2 ml-2 font-medium hover:underline md:mb-5"
        >
          <ChevronLeftIcon className="-ml-4 -mt-1 mr-2 inline-block h-4 w-4" />
          {intl.formatMessage({
            id: 'customer.order.back',
            defaultMessage: 'Back to order overview'
          })}
        </Link>
      </div>
      <div className="mb-4 flex flex-wrap justify-between gap-x-6 gap-y-4 border-b border-slate-700 pb-4 md:mb-8 ">
        <h1 className="text-2xl uppercase md:text-3xl">
          {intl.formatMessage(
            { id: 'customer.order.title', defaultMessage: 'Order #{orderNumber}' },
            { orderNumber }
          )}
        </h1>
        <CreateTicket orderNumber={orderNumber} customerData={customerData} />
      </div>
      <div className="grid gap-x-4 border-b border-slate-700 pb-4 md:px-4 md:pb-8 lg:grid-cols-2">
        <div>
          <h2 className="mb-6 text-xl uppercase md:text-2xl">
            {intl.formatMessage({ id: 'customer.order.details', defaultMessage: 'Order Details' })}
          </h2>
          <div className="grid grid-cols-2 gap-x-4 gap-y-1 md:gap-y-2">
            <div className="font-medium">
              {intl.formatMessage({
                id: 'customer.order.number.label',
                defaultMessage: 'Order Number'
              })}
            </div>
            <div>{orderNumber}</div>
            <div className="font-medium">
              {intl.formatMessage({
                id: 'customer.order.date.label',
                defaultMessage: 'Order Date'
              })}
            </div>
            <div>
              {new Date(purchaseDate).toLocaleString('en-US', {
                month: 'short',
                day: 'numeric',
                year: 'numeric',
                hour: 'numeric',
                minute: '2-digit',
                hour12: true
              })}
            </div>
            <div className="font-medium">
              {intl.formatMessage({
                id: 'customer.order.shippingAddress.label',
                defaultMessage: 'Shipping Address'
              })}
            </div>
            <div>
              {shippingAddress.street}, {shippingAddress.postalCode} {shippingAddress.city},{' '}
              {shippingAddress.country}
            </div>
            <div className="font-medium">
              {intl.formatMessage({
                id: 'customer.order.status.label',
                defaultMessage: 'Status'
              })}
            </div>
            <div>{orderStatus.name}</div>
          </div>
        </div>
      </div>
      {items.length > 0 && (
        <div className="mt-4 border-b border-slate-700 pb-8 md:mt-8 md:px-4">
          <h2 className="mb-6 text-xl uppercase md:text-2xl">
            {intl.formatMessage({
              id: 'customer.order.items.title',
              defaultMessage: 'Order Items'
            })}
          </h2>
          <div className="flex flex-col gap-y-4 md:gap-y-2">
            <div className="hidden w-full grid-cols-[1fr_2fr_1fr_1fr_1fr_128px] gap-x-16 text-left font-medium md:grid">
              <div>
                {intl.formatMessage({ id: 'customer.order.items.sku', defaultMessage: 'SKU' })}
              </div>
              <div>
                {intl.formatMessage({
                  id: 'customer.order.items.name',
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
                {intl.formatMessage({ id: 'pricing.total.label', defaultMessage: 'Total' })}
              </div>
              <div className="sr-only">
                {intl.formatMessage({
                  id: 'customer.order.items.reorder',
                  defaultMessage: 'Re-order'
                })}
              </div>
            </div>

            {items.map((item: any) => (
              <div
                key={item.id}
                className="grid items-center gap-x-16 gap-y-1 font-light md:grid-cols-[1fr_2fr_1fr_1fr_1fr_128px] md:gap-y-2"
              >
                <div className="flex justify-between">
                  <span className="font-medium md:hidden">
                    {intl.formatMessage({
                      id: 'customer.order.items.sku',
                      defaultMessage: 'SKU'
                    })}
                  </span>
                  {item.sku}
                </div>
                <div className="flex justify-between">
                  <span className="font-medium md:hidden">
                    {intl.formatMessage({
                      id: 'customer.order.items.name',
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
                    {intl.formatMessage({ id: 'pricing.total.label', defaultMessage: 'Total' })}
                  </span>
                  <Price
                    amount={item?.rowTotalInclTax}
                    currencyCode={currency}
                    currencyCodeClassName="hidden @[275px]/label:inline"
                  />
                </div>
                <Link className="btn btn-secondary" href={`/portal/product/${item?.sku}`}>
                  {intl.formatMessage({
                    id: 'customer.order.items.reorder',
                    defaultMessage: 'Re-order'
                  })}
                </Link>
              </div>
            ))}
          </div>
        </div>
      )}
      {totals && (
        <div className="mt-8 lg:pr-[208px]">
          <div className="grid w-full grid-cols-[repeat(2,minmax(0,max-content))] justify-end gap-x-8 gap-y-2 text-left">
            <div className="text-right font-medium">
              {intl.formatMessage({ id: 'pricing.subtotal.label', defaultMessage: 'Subtotal' })}
            </div>
            <div className="text-right">
              <Price
                amount={totals.subtotal}
                currencyCode={currency}
                currencyCodeClassName="hidden @[275px]/label:inline"
              />
            </div>
            <div className="text-right font-medium">
              {intl.formatMessage({ id: 'pricing.tax.label', defaultMessage: 'Tax' })}
            </div>
            <div className="text-right">
              <Price
                amount={totals.totalTax}
                currencyCode={currency}
                currencyCodeClassName="hidden @[275px]/label:inline"
              />
            </div>
            <div className="text-right font-medium">
              {intl.formatMessage({ id: 'pricing.shipping.label', defaultMessage: 'Shipping' })}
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
          </div>
        </div>
      )}
    </div>
  );
}
