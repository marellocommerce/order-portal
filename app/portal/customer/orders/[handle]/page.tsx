import { notFound } from 'next/navigation';
import { getOrderDetails } from 'lib/marello';
import Link from 'next/link';
import Price from 'components/price';
import { ChevronLeftIcon } from 'lucide-react';

export default async function OrderDetails({ params }: { params: { handle: string } }) {
  const orderDetails = await getOrderDetails(params.handle);

  if (!orderDetails) return notFound();

  const { orderNumber, purchaseDate, orderStatus, items, totals, shippingAddress } = orderDetails;

  return (
    <>
      <div className="mx-auto max-w-screen-2xl">
        <div className="relative">
          <Link
            href="/portal/customer/orders"
            className="absolute bottom-full mb-2 ml-2 font-medium hover:underline md:mb-5"
          >
            <ChevronLeftIcon className="-ml-4 -mt-1 mr-2 inline-block h-4 w-4" />
            Back to order overview
          </Link>
        </div>
        <div className="grid gap-x-4 border-b border-slate-700 pb-4 md:px-4 md:pb-8 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl uppercase md:text-3xl">Order details</h2>
            <div className="mt-4 grid grid-cols-2 gap-x-4 gap-y-1 md:gap-y-2">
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
          <div className="mt-4 border-b border-slate-700 pb-8 md:mt-8 md:px-4">
            <h2 className="mb-4 text-2xl uppercase md:mb-8 md:pb-4 md:text-3xl">Order Items</h2>
            <div className="flex flex-col gap-y-4 md:gap-y-2">
              <div className="hidden w-full grid-cols-[2fr_2fr_1fr_1fr_1fr_128px] gap-x-16 text-left font-medium md:grid">
                <div>SKU</div>
                <div>Product Name</div>
                <div>Quantity</div>
                <div className="text-right">Price / Unit</div>
                <div className="text-right">Total</div>
                <div className="sr-only">Re-order</div>
              </div>

              {items.map((item: any) => (
                <>
                  <div
                    key={item.id}
                    className="grid items-center gap-x-16 gap-y-1 font-light md:grid-cols-[2fr_2fr_1fr_1fr_1fr_128px] md:gap-y-2"
                  >
                    <div className="flex justify-between">
                      <span className="font-medium md:hidden">SKU</span>
                      {item.sku}
                    </div>
                    <div className="flex justify-between">
                      <span className="font-medium md:hidden">Product Name</span>
                      {item.name}
                    </div>
                    <div className="flex justify-between">
                      <span className="font-medium md:hidden">Quantity</span>
                      {item.quantity}
                    </div>
                    <div className="flex justify-between text-right md:justify-end">
                      <span className="font-medium md:hidden">Price / Unit</span>
                      <Price
                        amount={item?.price}
                        currencyCode={'EUR'}
                        currencyCodeClassName="hidden @[275px]/label:inline"
                      />
                    </div>
                    <div className="flex justify-between text-right font-medium md:justify-end">
                      <span className="font-medium md:hidden">Total</span>
                      <Price
                        amount={item?.rowTotalInclTax}
                        currencyCode={'EUR'}
                        currencyCodeClassName="hidden @[275px]/label:inline"
                      />
                    </div>
                    <Link className="btn btn-secondary" href={`/portal/product/${item?.sku}`}>
                      Re-order
                    </Link>
                  </div>
                </>
              ))}
            </div>
          </div>
        )}
        {totals && (
          <div className="mt-8 lg:pr-[208px]">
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
                  amount={totals.shipping ? totals.shipping : 0}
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
