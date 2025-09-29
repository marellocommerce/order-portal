import { Suspense } from 'react';
import Image from 'next/image';
import ShoppingListsWidget from 'components/widgets/shopping-lists';
import ShipmentsWidget from 'components/widgets/shipments';
import InvoicesWidget from 'components/widgets/invoices';
import ContactWidget from 'components/widgets/contact';
import OrdersWidget from 'components/widgets/orders';
import NewProductsWidget from 'components/widgets/new-products';
import TicketsWidget from 'components/widgets/tickets';
import MessagesWidget from 'components/widgets/messages';
import BannersWidget from 'components/widgets/banners';
import { getLocale, getSalesChannelData } from 'lib/marello';
import { getServerIntl } from 'utils/getServerIntl';
import type { Metadata } from 'next';
export const runtime = 'edge';

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const intl = await getServerIntl(locale);

  return {
    title: intl.formatMessage({ id: 'homepage.title', defaultMessage: 'Home' }),
    description: 'High-performance order portal built on Marello.',
    openGraph: {
      type: 'website'
    }
  };
}

export default async function HomePage() {
  const locale = await getLocale();
  const intl = await getServerIntl(locale);

  const salesChannelData = await getSalesChannelData();

  const { portal_configuration } = salesChannelData || {};
  const { content_setup, layout } = portal_configuration || {};

  const { banner } = layout || {};

  const { widgets } = content_setup || {};
  const {
    shipments,
    active_orders,
    due_invoices,
    open_carts,
    reorder_suggestions,
    frequently_bought,
    product_recall,
    banners,
    messages,
    new_products,
    contact_us
  } = widgets || {};
  return (
    <>
      <Suspense>
        <div className="bg-slate-50">
          {banner && (
            <div className="bg-white">
              <Image
                src={
                  banner
                    ? `${process.env.MARELLO_STORE_DOMAIN}${banner}`
                    : '/images/placeholder-banner.png'
                }
                alt="Banner"
                width={0}
                height={0}
                sizes="100vw"
                style={{ width: '100%', height: 'auto' }} // optional
                className="w-auto"
                priority
              />
            </div>
          )}
          <div className="mx-auto grid max-w-screen-2xl gap-4 px-4 py-8 md:grid-cols-2 xl:grid-cols-3 xl:gap-8">
            {shipments || active_orders || due_invoices ? (
              <div className="flex flex-col gap-y-4 xl:gap-y-8">
                <h1 className="text-3xl uppercase">
                  {intl.formatMessage({
                    id: 'homepage.widgets.ordersAndShipments.title',
                    defaultMessage: 'Orders & Shipments'
                  })}
                </h1>
                {shipments && <ShipmentsWidget />}
                {active_orders && <OrdersWidget />}
                {due_invoices && <InvoicesWidget />}
              </div>
            ) : null}
            {open_carts ? (
              <div className="flex flex-col gap-y-4 md:order-3 xl:order-2 xl:gap-y-8">
                <h1 className="text-3xl uppercase">
                  {intl.formatMessage({
                    id: 'homepage.widgets.ordering.title',
                    defaultMessage: 'Ordering'
                  })}
                </h1>
                {open_carts && <ShoppingListsWidget />}
              </div>
            ) : null}
            {new_products || contact_us ? (
              <div className="flex flex-col gap-y-4 md:order-2 md:row-span-2 xl:order-3 xl:row-span-1 xl:gap-y-8">
                <h1 className="text-3xl uppercase">
                  {intl.formatMessage({
                    id: 'homepage.widgets.information.title',
                    defaultMessage: 'Information'
                  })}
                </h1>
                {banners && <BannersWidget />}
                {/* Disable for now */}
                {/* {new_products && <NewProductsWidget />} */}
                {messages && <MessagesWidget />}
                <TicketsWidget />
                {contact_us && <ContactWidget />}
              </div>
            ) : null}
          </div>
        </div>
      </Suspense>
    </>
  );
}
