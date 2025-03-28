import { notFound } from 'next/navigation';
import { getOrderDetails } from 'lib/marello';
import Link from 'next/link';
import Price from 'components/price';
import { ChevronLeftIcon } from '@heroicons/react/24/outline';

export const runtime = 'edge';

export default async function OrderDetails({ params }: { params: { handle: string } }) {
  const orderDetails = await getOrderDetails(params.handle);

  if (!orderDetails) return notFound();

  const { orderNumber, purchaseDate, orderStatus, items, totals, shippingAddress } = orderDetails;

  return (
    <>
      <div className="mx-auto max-w-screen-2xl">
        <div className="relative">
          <Link
            href="/dashboard/customer/orders"
            className="absolute bottom-full mb-4 ml-2 font-medium hover:underline"
          >
            <ChevronLeftIcon className="-ml-4 -mt-1 mr-2 inline-block h-4 w-4" />
            Back to order overview
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-x-4 border-b border-slate-700 px-4 pb-8">
          <div>
            <h2 className="text-3xl font-thin uppercase">Order details</h2>
            <div className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2">
              <div className="font-medium">Order number</div>
              <div>{orderNumber}</div>
              <div className="font-medium">Order date</div>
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
              <div className="font-medium">Shipping Address</div>
              <div>
                {shippingAddress.street}, {shippingAddress.postalCode} {shippingAddress.city},{' '}
                {shippingAddress.country}
              </div>
              <div className="font-medium">Status</div>
              <div>{orderStatus.name}</div>
            </div>
          </div>
        </div>
        {items.length > 0 && (
          <div className="mt-8 border-b border-slate-700 px-4 pb-8">
            <h2 className="pb-4 text-3xl font-thin uppercase">Items</h2>
            <div className="grid w-full grid-cols-[2fr_2fr_1fr_1fr_1fr_128px] gap-x-16 gap-y-2 text-left font-medium">
              <div>SKU</div>
              <div>Product Name</div>
              <div>Quantity</div>
              <div className="text-right">Price / Unit</div>
              <div className="text-right">Total</div>
              <div className="sr-only">Re-order</div>

              {items.map((item: any) => (
                <>
                  <div
                    key={item.id}
                    className="col-span-6 grid grid-cols-[2fr_2fr_1fr_1fr_1fr_128px] items-center gap-x-16 gap-y-2 font-light"
                  >
                    <div>{item.sku}</div>
                    <div>{item.name}</div>
                    <div>{item.quantity}</div>
                    <div className="text-right">
                      <Price
                        amount={item?.price}
                        currencyCode={'EUR'}
                        currencyCodeClassName="hidden @[275px]/label:inline"
                      />
                    </div>
                    <div className="text-right font-medium">
                      <Price
                        amount={item?.rowTotalInclTax}
                        currencyCode={'EUR'}
                        currencyCodeClassName="hidden @[275px]/label:inline"
                      />
                    </div>
                    <Link
                      className="btn flex justify-center bg-slate-500 text-white hover:bg-slate-600"
                      href={`/dashboard/product/${item?.sku}`}
                    >
                      Re-order
                    </Link>
                  </div>
                </>
              ))}
            </div>
          </div>
        )}
        {totals && (
          <div className="mt-8 pr-[208px]">
            <div className="grid w-full grid-cols-[repeat(2,minmax(0,max-content))] justify-end gap-x-8 gap-y-2 text-left">
              <div className="text-right font-medium">Subtotal</div>
              <div className="text-right">
                <Price
                  amount={totals.subtotal}
                  currencyCode={'EUR'}
                  currencyCodeClassName="hidden @[275px]/label:inline"
                />
              </div>
              <div className="text-right font-medium">Tax</div>
              <div className="text-right">
                <Price
                  amount={totals.totalTax}
                  currencyCode={'EUR'}
                  currencyCodeClassName="hidden @[275px]/label:inline"
                />
              </div>
              <div className="text-right font-medium">Shipping</div>
              <div className="text-right">
                <Price
                  amount={totals.shipping}
                  currencyCode={'EUR'}
                  currencyCodeClassName="hidden @[275px]/label:inline"
                />
              </div>
              <div className="text-right text-xl font-medium">Grand Total</div>
              <div className="text-right text-xl font-medium">
                <Price
                  amount={totals.grandTotal}
                  currencyCode={'EUR'}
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
