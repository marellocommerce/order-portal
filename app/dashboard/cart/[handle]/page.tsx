import { Suspense } from 'react';
import Footer from 'components/layout/footer';
// import { Image } from 'lib/marello/types';
import { getCartDetails, getCustomerData, getCompanyAddresses } from 'lib/marello';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import CartItems from 'components/cart/cart-items';
import Cart from 'components/cart/cart';
import { get } from 'http';
import { SetCurrentCartButton } from 'components/cart/set-current-cart-button';

export const runtime = 'edge';

export default async function CartPage({ params }: { params: { handle: string } }) {
  const cartDetails = await getCartDetails(params.handle);

  if (!cartDetails) return notFound();

  const customerDataJSON = await getCustomerData();
  const customerData = customerDataJSON ? JSON.parse(customerDataJSON) : null;
  const companyId = customerData?.companyId;

  const addresses = companyId ? await getCompanyAddresses(companyId) : null;

  const { label, current, items, id } = cartDetails;
  return (
    <>
      <div className="mx-auto max-w-screen-2xl px-4 2xl:px-0">
        <div className="py-8 md:py-12 lg:flex-row lg:gap-8">
          <div className="">
            <div className="mb-8 flex items-center gap-x-4">
              <h1 className="text-4xl font-thin uppercase">{label}</h1>
              {current === true ? (
                <span className="rounded-full bg-slate-500 px-2 text-white">current</span>
              ) : (
                <SetCurrentCartButton
                  cart={{ id: params.handle, label, current }}
                  isListPage={true}
                />
              )}
            </div>
            <Cart cartId={params.handle} items={items} addresses={addresses} />
          </div>
        </div>
      </div>
    </>
  );
}
