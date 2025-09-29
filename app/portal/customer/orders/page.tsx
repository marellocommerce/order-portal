import { getCustomerData, getCustomerOrders, getLocale, getSalesChannelDetails } from 'lib/marello';
import { notFound } from 'next/navigation';
import Price from 'components/price';
import Orders from './orders';
import { getServerIntl } from 'utils/getServerIntl';
import type { Metadata } from 'next';

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const intl = await getServerIntl(locale);

  return {
    title: intl.formatMessage({ id: 'customer.menu.orders.label', defaultMessage: 'Orders' })
  };
}

export default async function OrderPage() {
  const customerDataJson = await getCustomerData();

  if (!customerDataJson) return notFound();
  const customerData = JSON.parse(customerDataJson);

  const { emailLowercase } = customerData;
  const orders = await getCustomerOrders(emailLowercase);
  const locale = await getLocale();
  const salesChannelDetails = await getSalesChannelDetails();
  const currency = salesChannelDetails?.currency || 'EUR';

  const intl = await getServerIntl(locale);

  const activeOrders = orders.filter((order: any) => order.orderStatus.id !== 'shipped');
  const completedOrders = orders.filter((order: any) => order.orderStatus.id === 'shipped');

  return (
    <>
      <div>
        <h1 className="mb-4 border-b border-slate-700 pb-4 text-2xl uppercase md:mb-8 md:text-3xl">
          {intl.formatMessage({
            id: 'customer.orders.title',
            defaultMessage: 'Orders'
          })}
        </h1>
        <div className="flex flex-col gap-y-2">
          {orders && orders.length > 0 ? (
            <>
              {activeOrders && activeOrders.length > 0 && (
                <Orders currency={currency} orders={activeOrders} completed={false} />
              )}
              {completedOrders && completedOrders.length > 0 && (
                <Orders
                  currency={currency}
                  orders={completedOrders}
                  completed={true}
                  hasActiveOrders={activeOrders && activeOrders.length > 0}
                />
              )}
            </>
          ) : (
            <div className="">
              <p>
                {intl.formatMessage({
                  id: 'customer.orders.notFound',
                  defaultMessage: 'No orders found.'
                })}
              </p>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
