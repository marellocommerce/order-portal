'use client';

import Price from 'components/price';
import clsx from 'clsx';
import { ChevronRightIcon } from 'lucide-react';
import { useIntl } from 'react-intl';

export default function Orders({
  orders,
  completed,
  hasActiveOrders
}: {
  orders: any[];
  completed?: boolean;
  hasActiveOrders?: boolean;
}) {
  const intl = useIntl();

  return (
    <div
      className={clsx('md:px-4', {
        'mt-4 border-t border-slate-700 pt-4 md:mt-8 md:pt-8': completed && hasActiveOrders
      })}
    >
      <h2 className="mb-4 text-2xl uppercase">
        {completed
          ? intl.formatMessage({
              id: 'customer.orders.items.completed',
              defaultMessage: 'Completed'
            })
          : intl.formatMessage({ id: 'customer.orders.active', defaultMessage: 'Active' })}
      </h2>
      <div className="flex w-full flex-col gap-y-4 md:gap-y-2">
        <div className="hidden grid-cols-[0.75fr_1.25fr_2.25fr_0.75fr_0.75fr_128px] gap-x-10 pb-2 text-left font-medium md:grid">
          <div>
            {intl.formatMessage({ id: 'customer.orders.items.id', defaultMessage: 'Order ID' })}
          </div>
          <div>
            {intl.formatMessage({ id: 'customer.orders.items.date', defaultMessage: 'Order Date' })}
          </div>
          <div>
            {intl.formatMessage({
              id: 'customer.orders.items.shippingAddress',
              defaultMessage: 'Shipping Address'
            })}
          </div>
          <div className="text-right">
            {intl.formatMessage({ id: 'customer.orders.items.status', defaultMessage: 'Status' })}
          </div>
          <div className="text-right">
            {intl.formatMessage({ id: 'customer.orders.items.total', defaultMessage: 'Total' })}
          </div>
          <div className="sr-only">
            {intl.formatMessage({ id: 'customer.orders.items.view', defaultMessage: 'View' })}
          </div>
        </div>

        {orders.map((order: any) => (
          <>
            <div
              key={order.id}
              className="relative grid items-center gap-x-10 gap-y-1 pr-8 font-light md:grid-cols-[0.75fr_1.25fr_2.25fr_0.75fr_0.75fr_128px] md:gap-y-2 md:pr-0"
            >
              <div className="flex justify-between">
                <span className="font-medium md:hidden">
                  {intl.formatMessage({
                    id: 'customer.orders.items.id',
                    defaultMessage: 'Order ID'
                  })}
                </span>
                {order.orderNumber}
              </div>
              <div className="flex justify-between">
                <span className="font-medium md:hidden">
                  {intl.formatMessage({
                    id: 'customer.orders.items.date',
                    defaultMessage: 'Order Date'
                  })}
                </span>
                {new Date(order.purchaseDate).toLocaleString('en-US', {
                  month: 'short',
                  day: 'numeric',
                  year: 'numeric',
                  hour: 'numeric',
                  minute: '2-digit',
                  hour12: true
                })}
              </div>
              <div className="flex justify-between">
                <span className="font-medium md:hidden">
                  {intl.formatMessage({
                    id: 'customer.orders.items.shippingAddress',
                    defaultMessage: 'Shipping Address'
                  })}
                </span>
                <div className="flex flex-col items-end gap-x-1 md:flex-row">
                  <span>
                    {order?.shippingAddress?.street}, {order?.shippingAddress?.postalCode}{' '}
                  </span>
                  <span>
                    {order?.shippingAddress?.city}, {order?.shippingAddress?.country}
                  </span>
                </div>
              </div>
              <div className="flex justify-between text-right md:justify-end">
                <span className="font-medium md:hidden">
                  {intl.formatMessage({
                    id: 'customer.orders.items.status',
                    defaultMessage: 'Status'
                  })}
                </span>
                {order?.orderStatus?.name}
              </div>
              <div className="flex justify-between text-right font-medium md:justify-end">
                <span className="font-medium md:hidden">
                  {intl.formatMessage({
                    id: 'customer.orders.items.total',
                    defaultMessage: 'Total'
                  })}
                </span>
                <Price
                  amount={order?.grandTotal}
                  currencyCode={'EUR'}
                  currencyCodeClassName="hidden @[275px]/label:inline"
                />
              </div>
              <a
                className="md:btn md:btn-secondary absolute right-0 top-0 md:static md:w-full"
                href={`/portal/customer/orders/${order.id}`}
              >
                <ChevronRightIcon className="h-6 w-6 md:hidden" />
                <span className="hidden md:block">
                  {intl.formatMessage({ id: 'customer.orders.items.view', defaultMessage: 'View' })}
                </span>
              </a>
            </div>
          </>
        ))}
      </div>
    </div>
  );
}
