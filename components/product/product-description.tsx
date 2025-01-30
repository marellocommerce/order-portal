import { AddToCart } from 'components/cart/add-to-cart';
import Price from 'components/price';
import Prose from 'components/prose';
import { Product } from 'lib/marello/types';
import { Fragment, Suspense } from 'react';
import { VariantSelector } from './variant-selector';

export function ProductDescription({ product, currency }: { product: Product; currency: string }) {
  return (
    <>
      <div className="mb-6 flex flex-col border-b pb-6 dark:border-neutral-700">
        <h1 className="mb-2 text-5xl font-medium">{product.name}</h1>
        {product.prices?.specialPrice ? (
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
        )}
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

      <Suspense fallback={null}>
        {/* <AddToCart variants={[product.id]} availableForSale={true} /> */}
      </Suspense>
    </>
  );
}
