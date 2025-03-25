import { Suspense } from 'react';
import Footer from 'components/layout/footer';
// import { Image } from 'lib/marello/types';
import { getCartDetails } from 'lib/marello';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import CartItems from 'components/cart/cart-items';

export const runtime = 'edge';

export default async function CartPage({ params }: { params: { handle: string } }) {
  const cartDetails = await getCartDetails(params.handle);

  if (!cartDetails) return notFound();

  const { label, current, items } = cartDetails;

  return (
    <>
      <div className="mx-auto max-w-screen-2xl">
        <div className="py-8 md:py-12 lg:flex-row lg:gap-8">
          <div className="grid grid-cols-[2fr_1fr]">
            <div className="mb-8 flex items-center gap-x-4">
              <h1 className="text-5xl font-medium">{label}</h1>
              {current === true && (
                <span className="rounded-full bg-slate-500 px-2 text-white">current</span>
              )}
            </div>
            <div className="col-start-1 flex flex-col gap-y-4">
              {items && items.length ? (
                <>
                  <div className="grid grid-cols-[3fr_1fr_1fr] gap-x-4">
                    <div>
                      <span className="font-bold">Items</span>
                    </div>
                    <div>
                      <span className="font-bold">Quantity</span>
                    </div>
                  </div>
                  <CartItems items={items} cartId={params.handle} />
                </>
              ) : (
                <div className="text-lg">No items in cart.</div>
              )}
            </div>
            <div className="flex items-center justify-center bg-slate-100">Go to Checkout!</div>
          </div>
        </div>
      </div>
    </>
  );
}
