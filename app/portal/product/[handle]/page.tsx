import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Suspense } from 'react';

import { GridTileImage } from 'components/grid/tile';
import Footer from 'components/layout/footer';
import { Gallery } from 'components/product/gallery';
import { ProductDescription } from 'components/product/product-description';
import { HIDDEN_PRODUCT_TAG } from 'lib/constants';
import { getCustomerData, getProducts, getSalesChannelDetails } from 'lib/marello';
import { Variant } from 'lib/marello/types';
import { ProductVariants } from 'components/product/product-variants';
import { ProductSpecifications } from 'components/product/product-specifications';
import { ProductAssets } from 'components/product/product-assets';
import Link from 'next/link';

export const runtime = 'edge';

// export async function generateMetadata({
//   params
// }: {
//   params: { handle: string };
// }): Promise<Metadata> {
//   const product = await getProduct(params.handle);

//   if (!product) return notFound();

//   const { url, width, height, altText: alt } = product.featuredImage || {};
//   const indexable = !product.tags.includes(HIDDEN_PRODUCT_TAG);

//   return {
//     title: product.seo.title || product.title,
//     description: product.seo.description || product.description,
//     robots: {
//       index: indexable,
//       follow: indexable,
//       googleBot: {
//         index: indexable,
//         follow: indexable
//       }
//     },
//     openGraph: url
//       ? {
//           images: [
//             {
//               url,
//               width,
//               height,
//               alt
//             }
//           ]
//         }
//       : null
//   };
// }

export default async function ProductPage({ params }: { params: { handle: string } }) {
  const productData = await getProducts(params.handle);
  if (!productData) return notFound();

  const salesChannelDetails = await getSalesChannelDetails();
  const { currency } = salesChannelDetails;
  const customerData = await getCustomerData();
  const discountPercentage = customerData ? JSON.parse(customerData).discountPercentage : 0;

  const { name, image, variantData } = productData;

  const { variants } = variantData;

  return (
    <>
      <div className="mx-auto max-w-screen-2xl">
        <div className="grid gap-x-6 gap-y-8 rounded-lg px-4 py-8 md:gap-y-16 lg:grid-cols-12 lg:flex-row lg:py-12">
          <div className="h-full w-full lg:col-span-4">
            <Suspense
              fallback={
                <div className="relative mx-auto aspect-square h-full max-h-[550px] overflow-hidden rounded-lg" />
              }
            >
              <Gallery
                images={[
                  {
                    src: image && image.media_url ? image.media_url : '',
                    altText: name ?? ''
                  }
                ]}
              />
            </Suspense>
          </div>

          <div className="basis-full lg:col-span-8">
            <ProductDescription
              product={productData}
              hasVariants={variants && variants.length > 0}
              variantData={variantData}
              currency={currency}
              discount={discountPercentage}
            />
          </div>
          {variants && variants.length > 0 && (
            <ProductVariants
              parentId={params.handle}
              variants={variants}
              currency={currency}
              discount={discountPercentage}
            />
          )}
          <ProductSpecifications />
          <ProductAssets />
        </div>
      </div>
    </>
  );
}
