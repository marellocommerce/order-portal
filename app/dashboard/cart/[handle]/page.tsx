import { Suspense } from 'react';
import Footer from 'components/layout/footer';
// import { Image } from 'lib/marello/types';
import { getCartDetails } from 'lib/marello';
import { notFound } from 'next/navigation';
import Link from 'next/link';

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
            <div className="flex items-center gap-x-4">
              <h1 className="mb-2 text-5xl font-medium">{label}</h1>
              {current === true && (
                <span className="rounded-full bg-slate-500 px-2 text-white">current</span>
              )}
            </div>
            {items && items.length ? (
              <div className="col-start-1 flex flex-col gap-y-4">
                <div className="grid grid-cols-[3fr_2fr_1fr] gap-x-4">
                  <div>
                    <span className="font-bold">Items</span>
                  </div>
                  <div>
                    <span className="font-bold">Quantity</span>
                  </div>
                </div>
                {items.map((item) => (
                  <div key={item.id} className="grid grid-cols-[3fr_2fr_1fr] gap-x-4">
                    <div>
                      <h3 className="text-lg font-medium">{item.attributes.productName}</h3>
                      <p>{item.attributes.productSku}</p>
                    </div>
                    <div>
                      <input
                        className="input"
                        type="number"
                        min="1"
                        defaultValue={item.attributes.quantity}
                      />
                    </div>
                    <div>
                      <button type="button" className="">
                        Remove
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : null}
            <div className="flex items-center justify-center bg-slate-100">Go to order!</div>
          </div>
        </div>
      </div>
    </>
  );
}
