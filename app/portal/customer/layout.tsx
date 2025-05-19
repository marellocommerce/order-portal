import { ReactNode, Suspense } from 'react';

import CustomerSidebar from 'components/customer/sidebar';
import Navbar from 'components/layout/navbar';

export default function AccountPage({ children }: { children: ReactNode }) {
  return (
    <>
      <div className="mx-auto grid max-w-screen-2xl gap-6 px-4 py-12 md:grid-cols-[1fr_2fr] md:py-16 lg:grid-cols-[1fr_3.5fr] xl:grid-cols-[1fr_5fr]">
        <CustomerSidebar />
        <Suspense>
          <div>{children}</div>
        </Suspense>
      </div>
    </>
  );
}
