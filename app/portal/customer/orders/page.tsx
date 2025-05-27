import { getCustomerData, getCustomerOrders, getSalesChannelDetails } from 'lib/marello';
import { notFound } from 'next/navigation';
import Price from 'components/price';
import Orders from './orders';
import { getServerIntl } from 'utils/getServerIntl';

export default async function OrderPage() {
  const customerDataJson = await getCustomerData();

  if (!customerDataJson) return notFound();
  const customerData = JSON.parse(customerDataJson);

  const { emailLowercase } = customerData;
  const orders = await getCustomerOrders(emailLowercase);
  const salesChannelData = await getSalesChannelDetails();
  const localeRaw = salesChannelData?.locale || 'en';
  const locale = localeRaw.split('_')[0];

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
                <Orders orders={activeOrders} completed={false} />
              )}
              {completedOrders && completedOrders.length > 0 && (
                <Orders
                  orders={completedOrders}
                  completed={true}
                  hasActiveOrders={activeOrders && activeOrders.length > 0}
                />
              )}
            </>
          ) : (
            <div className="text-center">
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
