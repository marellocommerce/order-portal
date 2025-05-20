import Price from 'components/price';
import clsx from 'clsx';
import { ChevronRightIcon } from 'lucide-react';

export default function Orders({
  orders,
  completed,
  hasActiveOrders
}: {
  orders: any[];
  completed?: boolean;
  hasActiveOrders?: boolean;
}) {
  return (
    <div
      className={clsx('md:px-4', {
        'mt-4 border-t border-slate-700 pt-4 md:mt-8 md:pt-8': completed && hasActiveOrders
      })}
    >
      <h2 className="mb-4 text-2xl uppercase">{completed ? 'Completed' : 'Active'}</h2>
      <div className="flex w-full flex-col gap-y-4 md:gap-y-2">
        <div className="hidden grid-cols-[0.75fr_1.25fr_2.25fr_0.75fr_0.75fr_128px] gap-x-10 pb-2 text-left font-medium md:grid">
          <div>Order</div>
          <div>Order Date</div>
          <div>Shipping Address</div>
          <div className="text-right">Status</div>
          <div className="text-right">Total</div>
          <div className="sr-only">View</div>
        </div>

        {orders.map((order: any) => (
          <>
            <div
              key={order.id}
              className="relative grid items-center gap-x-10 gap-y-1 pr-8 font-light md:grid-cols-[0.75fr_1.25fr_2.25fr_0.75fr_0.75fr_128px] md:gap-y-2 md:pr-0"
            >
              <div className="flex justify-between">
                <span className="font-medium md:hidden">Order</span>
                {order.orderNumber}
              </div>
              <div className="flex justify-between">
                <span className="font-medium md:hidden">Order Date</span>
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
                <span className="font-medium md:hidden">Shipping Address</span>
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
                <span className="font-medium md:hidden">Status</span>
                {order?.orderStatus?.name}
              </div>
              <div className="flex justify-between text-right font-medium md:justify-end">
                <span className="font-medium md:hidden">Total</span>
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
                <span className="hidden md:block">View</span>
              </a>
            </div>
          </>
        ))}
      </div>
    </div>
  );
}
