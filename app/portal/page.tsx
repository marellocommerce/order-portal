import { Suspense } from 'react';
import Image from 'next/image';
import ShoppingListsWidget from 'components/widgets/shopping-lists';
import ShipmentsWidget from 'components/widgets/shipments';
import InvoicesWidget from 'components/widgets/invoices';
import ContactWidget from 'components/widgets/contact';
import OrdersWidget from 'components/widgets/orders';
import NewProductsWidget from 'components/widgets/new-products';
import { getCustomerData } from 'lib/marello';
export const runtime = 'edge';

export const metadata = {
  description: 'High-performance order portal built with Next.js, Vercel, and Marello.',
  openGraph: {
    type: 'website'
  }
};

export default async function HomePage() {
  const customerDataJSON = await getCustomerData();
  const customerData = customerDataJSON ? JSON.parse(customerDataJSON) : null;
  const customerName = customerData?.firstName || 'Customer';

  return (
    <>
      <Suspense>
        <div className="bg-slate-50">
          <div className="max-w-screen mx-auto grid grid-cols-3">
            <Image
              src={'/images/hero-image-1.png'}
              width={0}
              height={0}
              sizes="100vw"
              style={{ width: '100%', height: 'auto' }} // optional
              alt="Logo"
              className="w-auto"
              priority
            />
            <Image
              src={'/images/hero-image-2.png'}
              width={0}
              height={0}
              sizes="100vw"
              style={{ width: '100%', height: 'auto' }} // optional
              alt="Logo"
              className="w-auto"
              priority
            />
            <Image
              src={'/images/hero-image-3.png'}
              width={0}
              height={0}
              sizes="100vw"
              style={{ width: '100%', height: 'auto' }} // optional
              alt="Logo"
              className="w-auto"
              priority
            />
          </div>
          <div className="mx-auto grid max-w-screen-2xl gap-4 px-4 py-8 md:grid-cols-2 xl:grid-cols-3 xl:gap-8">
            <div className="flex flex-col gap-y-4 xl:gap-y-8">
              <h1 className="text-3xl font-thin uppercase">Orders & Shipments</h1>
              <ShipmentsWidget />
              <OrdersWidget />
              <InvoicesWidget />
            </div>
            <div className="flex flex-col gap-y-4 md:order-3 xl:order-2 xl:gap-y-8">
              <h1 className="text-3xl font-thin uppercase">Ordering</h1>
              <ShoppingListsWidget />
            </div>
            <div className="flex flex-col gap-y-4 md:order-2 md:row-span-2 xl:order-3 xl:row-span-1 xl:gap-y-8">
              <h1 className="text-3xl font-thin uppercase">Information</h1>
              <NewProductsWidget />
              <ContactWidget />
            </div>
          </div>
        </div>
      </Suspense>
    </>
  );
}
