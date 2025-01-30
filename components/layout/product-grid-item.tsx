import Grid from 'components/grid';
import { Product } from 'lib/marello/types';
import Link from 'next/link';
import Image from 'next/image';
import clsx from 'clsx';
import Price from 'components/price';

export default function ProductGridItem({
  product,
  currency,
  viewMode
}: {
  product: Product[];
  currency: string;
  viewMode: string;
}) {
  const viewModeListClasses = 'grid grid-cols-[160px_auto] h-full col-span-full';
  const viewModeGridClasses = 'flex flex-col h-full';

  if (!product) return;

  return (
    <>
      <li className={`p-4 ${viewMode === 'list' ? viewModeListClasses : viewModeGridClasses}`}>
        <Link
          className="relative inline-block aspect-square w-full border border-slate-500"
          href={`/dashboard/product/${product.id}`}
        >
          {product.imagePath && (
            <Image
              alt={product.name}
              className={clsx('relative h-full object-contain')}
              src={product.imagePath}
              fill
              sizes="(min-width: 768px) 33vw, (min-width: 640px) 50vw, 100vw"
            />
          )}
        </Link>
        <div></div>
        <div className={`mt-6 flex h-full ${viewMode === 'grid' ? 'flex-col' : ''}`}>
          <Link className="" href={`/dashboard/product/${product.id}`}>
            <h3 className="mr-4 line-clamp-2 flex-grow font-semibold leading-none tracking-tight">
              {product?.name}
            </h3>
          </Link>
          <div>{product.id}</div>
          <div className="mb-2 mt-6">
            <div className="flex items-center justify-between font-semibold">
              <div>Your price</div>
              <div className="flex gap-x-2">
                {product?.prices?.specialPrice ? (
                  <Price
                    className="text-sm font-normal leading-6 text-gray-400 line-through"
                    amount={product?.prices?.defaultPrice}
                    currencyCode={currency}
                  />
                ) : (
                  <Price
                    className=""
                    amount={product?.prices?.defaultPrice}
                    currencyCode={currency}
                  />
                )}
                {product?.prices?.specialPrice ? (
                  <Price
                    className="ml-2"
                    amount={product?.prices?.specialPrice}
                    currencyCode={currency}
                  />
                ) : null}
              </div>
            </div>
            {product?.prices?.msrpPrice && (
              <div className="flex items-center justify-between">
                <div>MSRP</div>
                <div className="flex gap-x-2">
                  <Price className="" amount={product.prices.msrpPrice} currencyCode={currency} />
                </div>
              </div>
            )}
          </div>

          <Link
            className="mt-auto w-full rounded-lg bg-slate-500 py-2 text-center leading-none text-white hover:bg-slate-600"
            href={`/dashboard/product/${product.id}`}
          >
            <span>Show details</span>
          </Link>
        </div>
      </li>
    </>
  );
}
