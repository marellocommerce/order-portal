import Navbar from 'components/layout/navbar';
import { GeistSans } from 'geist/font';
import { ensureStartsWith } from 'lib/utils';
import { ReactNode, Suspense } from 'react';
import '../globals.css';
import Footer from 'components/layout/footer';
import { request } from 'http';

export default async function Portal({ children }: { children: ReactNode }) {
  return (
    <Suspense>
      <Navbar />
      <Suspense>{children}</Suspense>
      <Suspense>
        <Footer />
      </Suspense>
    </Suspense>
  );
}
