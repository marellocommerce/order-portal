import { ReactNode, Suspense } from 'react';

import Footer from 'components/layout/footer';

export const runtime = 'edge';

export default async function AccountPage({ children }: { children: ReactNode }) {
  return (
    <>
      <div className="mx-auto grid max-w-screen-2xl grid-cols-[400px_1fr] gap-x-16 py-16">
        <div className="bg-slate-200 p-6">
          <ul>
            <li>
              <a href="/dashboard/customer/info">Account information</a>
            </li>
            <li>
              <a href="/dashboard/customer/orders">Orders</a>
            </li>
          </ul>
        </div>
        <Suspense>
          <div>{children}</div>
        </Suspense>
      </div>
      <Suspense>
        <Footer />
      </Suspense>
    </>
  );
}
