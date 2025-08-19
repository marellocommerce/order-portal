import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Suspense } from 'react';

import { GridTileImage } from 'components/grid/tile';
import Footer from 'components/layout/footer';
import { Gallery } from 'components/product/gallery';
import { ProductDescription } from 'components/product/product-description';
import { HIDDEN_PRODUCT_TAG } from 'lib/constants';
import {
  getCustomerData,
  getProducts,
  getRelatedProducts,
  getUpsellProducts,
  getSalesChannelDetails
} from 'lib/marello';
import { Variant } from 'lib/marello/types';
import { ProductVariants } from 'components/product/product-variants';
import { ProductSpecifications } from 'components/product/product-specifications';
import { ProductAssets } from 'components/product/product-assets';
import Link from 'next/link';
import { ProductRelated } from 'components/product/product-related';
import { ProductUpsell } from 'components/product/product-upsell';
import { ProductNavigation } from 'components/product/product-navigation';

export const runtime = 'edge';

export async function generateMetadata(props: {
  params: Promise<{ handle: string }>;
}): Promise<Metadata> {
  const params = await props.params;
  const product = await getProducts(params.handle);

  if (!product) return notFound();

  const { name } = product || {};

  return {
    title: name || ''
  };
}

export default async function ProductPage(props: { params: Promise<{ handle: string }> }) {
  const params = await props.params;
  const productData = await getProducts(params.handle);
  if (!productData) return notFound();

  const salesChannelDetails = await getSalesChannelDetails();
  const relatedProducts = await getRelatedProducts(params.handle);
  const upsellProducts = await getUpsellProducts(params.handle);
  const { currency } = salesChannelDetails;
  const customerData = await getCustomerData();
  const discountPercentage = customerData ? JSON.parse(customerData).discountPercentage : 0;

  const { name, image, variantData } = productData;

  const { variants } = variantData;

  return (
    <>
      <div className="mx-auto max-w-screen-2xl">
        <div className="grid gap-x-6 gap-y-8 rounded-lg px-4 py-8 lg:grid-cols-12 lg:flex-row lg:py-12">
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

          <ProductNavigation
            hasRelated={relatedProducts && relatedProducts.length > 0 ? true : false}
            hasUpsell={upsellProducts && upsellProducts.length > 0 ? true : false}
            hasVariants={variants && variants.length > 0 ? true : false}
          />
          {variants && variants.length > 0 && (
            <ProductVariants
              parentId={params.handle}
              variants={variants}
              currency={currency}
              discount={discountPercentage}
            />
          )}
          {relatedProducts && relatedProducts.length > 0 && (
            <ProductRelated
              parentId={params.handle}
              products={relatedProducts}
              currency={currency}
              discount={discountPercentage}
            />
          )}
          {upsellProducts && upsellProducts.length > 0 && (
            <ProductUpsell
              parentId={params.handle}
              products={upsellProducts}
              currency={currency}
              discount={discountPercentage}
            />
          )}
          <ProductSpecifications attributes={productData?.attributes} />
          <ProductAssets />
        </div>
      </div>
    </>
  );
}
