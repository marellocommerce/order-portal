import { getCustomerData, getCustomerOrders } from 'lib/marello';
import { notFound } from 'next/navigation';
import Price from 'components/price';
export const runtime = 'edge';

export default async function OrderPage() {
  const customerDataJson = await getCustomerData();

  if (!customerDataJson) return notFound();
  const customerData = JSON.parse(customerDataJson);

  const { namePrefix, firstName, lastName, emailLowercase, company, companyId } = customerData;
  const orders = await getCustomerOrders(emailLowercase);

  const nonCompletedOrders = orders.filter((order: any) => order.orderStatus.id !== 'shipped');
  const completedOrders = orders.filter((order: any) => order.orderStatus.id === 'shipped');

  return (
    <>
      <div>
        <h1 className="mb-8 text-3xl font-thin uppercase">Orders</h1>
        <div className="flex flex-col gap-y-2">
          {orders && orders.length > 0 ? (
            <>
              {nonCompletedOrders && nonCompletedOrders.length > 0 && (
                <div className="border-t border-slate-700 px-4 py-8">
                  <h2 className="mb-4 text-2xl font-thin uppercase">Active</h2>
                  <div className="grid w-full grid-cols-[0.75fr_1.25fr_2.25fr_0.75fr_0.75fr_128px] gap-x-10 gap-y-2 pb-2 text-left font-medium">
                    <div>Order</div>
                    <div>Order Date</div>
                    <div>Shipping Address</div>
                    <div className="text-right">Status</div>
                    <div className="text-right">Total</div>
                    <div className="sr-only">View</div>

                    {nonCompletedOrders.map((order: any) => (
                      <>
                        <div
                          key={order.id}
                          className="col-span-6 grid grid-cols-[0.75fr_1.25fr_2.25fr_0.75fr_0.75fr_128px] items-center gap-x-10 gap-y-2 font-light"
                        >
                          <div>{order.orderNumber}</div>
                          <div>
                            {new Date(order.purchaseDate).toLocaleString('en-US', {
                              month: 'short',
                              day: 'numeric',
                              year: 'numeric',
                              hour: 'numeric',
                              minute: '2-digit',
                              hour12: true
                            })}
                          </div>
                          <div>
                            {order?.shippingAddress?.street}, {order?.shippingAddress?.postalCode}{' '}
                            {order?.shippingAddress?.city}, {order?.shippingAddress?.country}
                          </div>
                          <div className="text-right">{order?.orderStatus?.name}</div>
                          <div className="text-right font-medium">
                            <Price
                              amount={order?.grandTotal}
                              currencyCode={'EUR'}
                              currencyCodeClassName="hidden @[275px]/label:inline"
                            />
                          </div>
                          <div>
                            <a
                              className="btn flex w-full justify-center bg-slate-500 text-white hover:bg-slate-600"
                              href={`/dashboard/customer/orders/${order.id}`}
                            >
                              View
                            </a>
                          </div>
                        </div>
                      </>
                    ))}
                  </div>
                </div>
              )}
              {completedOrders && completedOrders.length > 0 && (
                <div className="border-t border-slate-700 px-4 py-8">
                  <h2 className="mb-4 text-2xl font-thin uppercase">Completed</h2>
                  <div className="grid w-full grid-cols-[0.75fr_1.25fr_2.25fr_0.75fr_0.75fr_128px] gap-x-10 gap-y-2 pb-2 text-left font-medium">
                    <div>Order</div>
                    <div>Order Date</div>
                    <div>Shipping Address</div>
                    <div className="text-right">Status</div>
                    <div className="text-right">Total</div>
                    <div className="sr-only">View</div>

                    {completedOrders.map((order: any) => (
                      <>
                        <div
                          key={order.id}
                          className="col-span-6 grid grid-cols-[0.75fr_1.25fr_2.25fr_0.75fr_0.75fr_128px] items-center gap-x-10 gap-y-2 font-light"
                        >
                          <div>{order.orderNumber}</div>
                          <div>
                            {new Date(order.purchaseDate).toLocaleString('en-US', {
                              month: 'short',
                              day: 'numeric',
                              year: 'numeric',
                              hour: 'numeric',
                              minute: '2-digit',
                              hour12: true
                            })}
                          </div>
                          <div>
                            {order?.shippingAddress?.street}, {order?.shippingAddress?.postalCode}{' '}
                            {order?.shippingAddress?.city}, {order?.shippingAddress?.country}
                          </div>
                          <div className="text-right">{order?.orderStatus?.name}</div>
                          <div className="text-right font-medium">
                            <Price
                              amount={order?.grandTotal}
                              currencyCode={'EUR'}
                              currencyCodeClassName="hidden @[275px]/label:inline"
                            />
                          </div>
                          <div>
                            <a
                              className="btn flex w-full justify-center bg-slate-500 text-white hover:bg-slate-600"
                              href={`/dashboard/customer/orders/${order.id}`}
                            >
                              View
                            </a>
                          </div>
                        </div>
                      </>
                    ))}
                  </div>
                </div>
              )}
            </>
          ) : (
            <div className="text-center">
              <p>No orders found.</p>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
