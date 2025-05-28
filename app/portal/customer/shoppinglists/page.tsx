import { getCartsForCustomer, getLocale } from 'lib/marello';
import Link from 'next/link';
import { CheckIcon } from 'lucide-react';
import { getServerIntl } from 'utils/getServerIntl';
import type { Metadata } from 'next';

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
    <>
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
              <div className="hidden w-full grid-cols-[80px_1fr_120px_80px] gap-x-10 gap-y-2 pb-2 text-left font-medium md:grid">
                <div>
                  {intl.formatMessage({
                    id: 'customer.shoppinglists.items.id',
                    defaultMessage: 'ID'
                  })}
                </div>
                <div>
                  {intl.formatMessage({
                    id: 'customer.shoppinglists.items.label',
                    defaultMessage: 'Label'
                  })}
                </div>
                <div>
                  {intl.formatMessage({
                    id: 'customer.shoppinglists.items.current',
                    defaultMessage: 'Current'
                  })}
                </div>
              </div>
              <div className="flex flex-col gap-y-4 md:gap-y-2">
                {customerCarts.map((cart: any) => (
                  <div
                    key={cart.id}
                    className="grid items-center gap-x-10 gap-y-1 font-light md:grid-cols-[80px_1fr_120px_80px] md:gap-y-2"
                  >
                    <span className="flex justify-between">
                      <span className="font-medium md:hidden">
                        {intl.formatMessage({
                          id: 'customer.shoppinglists.items.id',
                          defaultMessage: 'ID'
                        })}
                      </span>
                      {cart.id}
                    </span>
                    <span className="flex justify-between">
                      <span className="font-medium md:hidden">
                        {intl.formatMessage({
                          id: 'customer.shoppinglists.items.label',
                          defaultMessage: 'Label'
                        })}
                      </span>
                      {cart.label}
                    </span>
                    <span className="flex justify-between">
                      <span className="font-medium md:hidden">
                        {intl.formatMessage({
                          id: 'customer.shoppinglists.items.current',
                          defaultMessage: 'Current'
                        })}
                      </span>
                      {cart.current ? <CheckIcon className="h-6 w-6 text-green-500" /> : null}
                    </span>
                    <Link className="btn btn-primary" href={`/portal/cart/${cart.id}`}>
                      <span>
                        {intl.formatMessage({
                          id: 'customer.shoppinglists.items.view',
                          defaultMessage: 'View'
                        })}
                      </span>
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="text-center">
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
    </>
  );
}
