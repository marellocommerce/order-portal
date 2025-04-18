import { Carousel } from 'components/carousel';
import { ThreeItemGrid } from 'components/grid/three-items';
import Footer from 'components/layout/footer';
import { Suspense } from 'react';
import { cookies } from 'next/headers';
import Image from 'next/image';
export const runtime = 'edge';
import { getCollectionProducts, getCustomerData } from 'lib/marello';
import ProductGrid from 'components/layout/product-grid';

export const metadata = {
  description: 'High-performance order portal built with Next.js, Vercel, and Marello.',
  openGraph: {
    type: 'website'
  }
};

export default async function HomePage() {
  const newProductsCollection = await getCollectionProducts({
    collection: '17',
    page: 1,
    pageSize: 5
  });

  const customerData = await getCustomerData();
  const discountPercentage = customerData ? JSON.parse(customerData).discountPercentage : 0;

  const { products } = newProductsCollection;

  return (
    <>
      {/* <ThreeItemGrid /> */}
      <Suspense>
        {/* <Carousel /> */}
        <div className="">
          <div className="grid grid-cols-3">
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
          {products.length > 0 ? (
            <div className="mx-auto max-w-screen-2xl">
              <ProductGrid
                products={products}
                currency={'EUR'}
                showToolbar={false}
                discount={discountPercentage}
              />
            </div>
          ) : null}
        </div>
      </Suspense>
    </>
  );
}
