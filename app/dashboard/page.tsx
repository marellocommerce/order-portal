import { Carousel } from 'components/carousel';
import { ThreeItemGrid } from 'components/grid/three-items';
import Footer from 'components/layout/footer';
import { Suspense } from 'react';
import { cookies } from 'next/headers';

export const runtime = 'edge';

export const metadata = {
  description: 'High-performance order portal built with Next.js, Vercel, and Marello.',
  openGraph: {
    type: 'website'
  }
};

export default async function HomePage() {
  return (
    <>
      {/* <ThreeItemGrid /> */}
      <Suspense>
        {/* <Carousel /> */}
        <div className="p-16">
          <h1 className="text-center text-5xl font-bold">Welcome to the ACME order portal</h1>
        </div>
        <Suspense>
          <Footer />
        </Suspense>
      </Suspense>
    </>
  );
}
