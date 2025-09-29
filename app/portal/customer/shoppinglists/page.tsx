import { getCartsForCustomer, getLocale } from 'lib/marello';
import Link from 'next/link';
import { CheckIcon, Omega } from 'lucide-react';
import { getServerIntl } from 'utils/getServerIntl';
import type { Metadata } from 'next';
import Price from 'components/price';
import { EditCartButton } from 'components/cart/edit-cart-button';
import { RemoveCartButton } from 'components/cart/remove-cart-button';
import { SetCurrentCartButton } from 'components/cart/set-current-cart-button';

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const intl = await getServerIntl(locale);

  return {
    title: intl.formatMessage({
      id: 'customer.menu.shoppingLists.label',
      defaultMessage: 'Shopping Lists'
    })
  };
}

export default async function OrderPage() {
  const customerCarts = await getCartsForCustomer();
  const locale = await getLocale();

  const intl = await getServerIntl(locale);

  return (
    <div>
      <h1 className="mb-4 border-b border-slate-700 pb-4 text-2xl uppercase md:mb-8 md:text-3xl">
        {intl.formatMessage({
          id: 'customer.shoppinglists.title',
          defaultMessage: 'Shopping Lists'
        })}
      </h1>
      <div className="flex flex-col gap-y-2 md:px-4">
        {customerCarts && customerCarts.length > 0 ? (
          <div>
            <div className="hidden w-full grid-cols-[1fr_0.5fr_0.5fr_1fr_1fr_80px_120px] gap-x-8 gap-y-2 pb-2 text-left font-medium md:grid">
              <div>
                {intl.formatMessage({
                  id: 'customer.shoppinglists.items.name',
                  defaultMessage: 'Name'
                })}
              </div>
              <div>
                {intl.formatMessage({
                  id: 'customer.shoppinglists.items.items',
                  defaultMessage: 'Items'
                })}
              </div>
              <div>
                {intl.formatMessage({
                  id: 'customer.shoppinglists.items.products',
                  defaultMessage: 'Products'
                })}
              </div>
              {/* <div className='text-right'>
                  {intl.formatMessage({
                    id: 'customer.shoppinglists.items.total',
                    defaultMessage: 'Total'
                  })}
                </div> */}
              <div>
                {intl.formatMessage({
                  id: 'customer.shoppinglists.items.createdAt',
                  defaultMessage: 'Created At'
                })}
              </div>
              <div>
                {intl.formatMessage({
                  id: 'customer.shoppinglists.items.updatedAt',
                  defaultMessage: 'Updated At'
                })}
              </div>
              <div>
                <span className="sr-only">
                  {intl.formatMessage({
                    id: 'customer.shoppinglists.items.updatedAt',
                    defaultMessage: 'Updated At'
                  })}
                </span>
              </div>
              <div>
                <span className="sr-only">
                  {intl.formatMessage({
                    id: 'customer.shoppinglists.items.view',
                    defaultMessage: 'View'
                  })}
                </span>
              </div>
            </div>
            <div className="flex flex-col gap-y-4 md:gap-y-2">
              {customerCarts.map((cart: any) => {
                const createdAt = new Date(cart.createdAt);
                const updatedAt = new Date(cart.updatedAt);

                return (
                  <div
                    key={cart.id}
                    className="grid items-start gap-x-8 gap-y-1 font-light md:grid-cols-[1fr_0.5fr_0.5fr_1fr_1fr_80px_120px] md:gap-y-2"
                  >
                    <span className="flex justify-between gap-x-6">
                      <span className="font-medium md:hidden">
                        {intl.formatMessage({
                          id: 'customer.shoppinglists.items.name',
                          defaultMessage: 'Name'
                        })}
                      </span>
                      {cart.label}
                    </span>
                    <span className="flex justify-between gap-x-6">
                      <span className="font-medium md:hidden">
                        {intl.formatMessage({
                          id: 'customer.shoppinglists.items.items',
                          defaultMessage: 'Items'
                        })}
                      </span>
                      {cart.totalQuantity}
                    </span>
                    <span className="flex justify-between gap-x-6">
                      <span className="font-medium md:hidden">
                        {intl.formatMessage({
                          id: 'customer.shoppinglists.items.products',
                          defaultMessage: 'Products'
                        })}
                      </span>
                      {cart.totalItems}
                    </span>
                    {/* <span className="flex justify-between md:justify-end">
                        <span className="font-medium md:hidden">
                          {intl.formatMessage({
                            id: 'customer.shoppinglists.items.total',
                            defaultMessage: 'Total'
                          })}
                        </span>
                        <Price
                          currencyCode={currency}
                          amount={cart.subtotal}
                          className="text-lg font-medium"
                        />
                      </span> */}
                    <span className="flex justify-between gap-x-6">
                      <span className="font-medium md:hidden">
                        {intl.formatMessage({
                          id: 'customer.shoppinglists.items.createdAt',
                          defaultMessage: 'Created At'
                        })}
                      </span>
                      {createdAt.toLocaleString('en-US', {
                        month: 'short',
                        day: 'numeric',
                        year: 'numeric',
                        hour: 'numeric',
                        minute: '2-digit',
                        hour12: true
                      })}
                    </span>
                    <span className="flex justify-between gap-x-6">
                      <span className="font-medium md:hidden">
                        {intl.formatMessage({
                          id: 'customer.shoppinglists.items.updatedAt',
                          defaultMessage: 'Updated At'
                        })}
                      </span>
                      {updatedAt.toLocaleString('en-US', {
                        month: 'short',
                        day: 'numeric',
                        year: 'numeric',
                        hour: 'numeric',
                        minute: '2-digit',
                        hour12: true
                      })}
                    </span>
                    <span className="flex h-7 items-center justify-end gap-x-1">
                      <SetCurrentCartButton cart={cart} />
                      <EditCartButton cart={cart} />
                      {cart.current === false ? <RemoveCartButton cartId={cart.id} /> : null}
                    </span>
                    <Link className="btn btn-secondary" href={`/portal/cart/${cart.id}`}>
                      <span>
                        {intl.formatMessage({
                          id: 'customer.shoppinglists.items.view',
                          defaultMessage: 'View'
                        })}
                      </span>
                    </Link>
                  </div>
                );
              })}
            </div>
          </div>
        ) : (
          <div className="">
            <p>
              {intl.formatMessage({
                id: 'customer.shoppinglists.notFound',
                defaultMessage: 'No orders found.'
              })}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
