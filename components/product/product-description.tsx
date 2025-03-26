import { AddToCart } from 'components/cart/add-to-cart';
import Price from 'components/price';
import Prose from 'components/prose';
import { Product } from 'lib/marello/types';
import { Fragment, Suspense } from 'react';
import { VariantSelector } from './variant-selector';

export function ProductDescription({
  product,
  variantData,
  currency,
  hasVariants
}: {
  product: Product | undefined;
  currency: string;
  variantData: any;
  hasVariants: boolean;
}) {
  const { variantName, variantDescription } = variantData;

  if (!product) return null;

  return (
    <>
      <div className="mb-6 flex flex-col pb-6">
        <h1 className="mb-4 text-5xl font-thin">{variantName ? variantName : product.name}</h1>
        {variantDescription ? (
          <Prose className="mb-6 text-xl font-light" html={variantDescription} />
        ) : null}
        {!hasVariants ? (
          product.prices?.specialPrice ? (
            <Fragment>
              <Price
                className="text-sm text-gray-500 line-through"
                amount={product.prices?.defaultPrice}
                currencyCode={currency}
                currencyCodeClassName="hidden"
              />
              <div className="mr-auto w-auto rounded-full bg-blue-600 p-2 text-sm text-white">
                <Price amount={product.prices?.specialPrice} currencyCode={currency} />
              </div>
            </Fragment>
          ) : (
            <div className="mr-auto w-auto rounded-full bg-blue-600 p-2 text-sm text-white">
              <Price amount={product.prices?.defaultPrice} currencyCode={currency} />
            </div>
          )
        ) : null}
      </div>
      {/* <Suspense fallback={null}>
        <VariantSelector options={product.options} variants={product.variants} />
      </Suspense> */}

      {/* {product.descriptionHtml ? (
        <Prose
          className="mb-6 text-sm leading-tight dark:text-white/[60%]"
          html={product.descriptionHtml}
        />
      ) : null} */}
      {!hasVariants ? (
        <Suspense fallback={null}>
          <AddToCart availableForSale={true} productsToAdd={[{ id: product.id, quantity: 1 }]} />
        </Suspense>
      ) : null}
    </>
  );
}
