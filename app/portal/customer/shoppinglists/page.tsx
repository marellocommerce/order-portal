import { getCartsForCustomer } from 'lib/marello';
export const runtime = 'edge';
import Link from 'next/link';

export default async function OrderPage() {
  const customerCarts = await getCartsForCustomer();

  return (
    <>
      <div>
        <h1 className="mb-8 border-b border-slate-700 pb-4 text-3xl font-thin uppercase">
          Shoppinglists
        </h1>
        <div className="flex flex-col gap-y-2 px-4">
          {customerCarts && customerCarts.length > 0 ? (
            <div>
              <div className="grid w-full grid-cols-[80px_1fr_120px_80px_80px] gap-x-10 gap-y-2 pb-2 text-left font-medium">
                <div>ID</div>
                <div>Label</div>
                <div>Current</div>
              </div>
              <div className="flex flex-col gap-y-2">
                {customerCarts.map((cart: any) => (
                  <div
                    key={cart.id}
                    className="col-span-6 grid grid-cols-[80px_1fr_120px_80px_80px] items-center gap-x-10 gap-y-2 font-light"
                  >
                    <span>{cart.id}</span>
                    <span>{cart.label}</span>
                    <span>{cart.current ? 'true' : 'false'}</span>
                    <Link className="btn btn-primary" href={`/portal/cart/${cart.id}`}>
                      <span>View</span>
                    </Link>
                  </div>
                ))}
              </div>
            </div>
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
