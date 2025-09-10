'use client';

import Grid from 'components/grid';
import { Product, ProductToAdd } from 'lib/marello/types';
import Link from 'next/link';
import Image from 'next/image';
import clsx from 'clsx';
import Price from 'components/price';
import { useState, useEffect, Suspense } from 'react';
import { ProductInventory } from 'components/product/product-inventory';
import { QuantityStepper } from 'components/product/quantity-stepper';
import { AddToCart } from 'components/cart/add-to-cart';
import { useIntl } from 'react-intl';
import { AddToCollection } from 'components/customer/collections/add-to-collection';
import { RemoveFromCollection } from 'components/customer/collections/remove-from-collection';

export default function ProductGridItem({
  index,
  product,
  currency,
  viewMode,
  discount,
  collectionId,
  collectionProductIds,
  columns
}: {
  index: number;
  product: Product;
  currency: string;
  viewMode: string;
  discount: number;
  collectionId?: string;
  collectionProductIds?: { id: string }[];
  columns?: number;
}) {
  const viewModeListClasses =
    'grid grid-cols-[64px_1fr] md:grid-cols-[80px_1fr_240px_160px_140px] lg:grid-cols-[160px_1fr_240px_160px_160px] items-start h-full gap-x-4 lg:gap-x-6 col-span-full';
  const viewModeGridClasses =
    'grid grid-cols-[64px_1fr] gap-x-4 md:gap-x-0 md:flex md:flex-col h-full md:py-4';

  if (!product) return;

  const intl = useIntl();
  const [windowWidth, setWindowWidth] = useState<number>(0);
  const { id, prices, image, name, inventoryData, suppliers } = product;
  const [productsToAdd, setProductsToAdd] = useState<ProductToAdd>({ id: id, quantity: 1 });

  // Track window size for breakpoints
  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Determine how many images get priority based on breakpoints
  const getPriorityCount = () => {
    if (windowWidth >= 1280) return columns || 5; // Desktop
    if (windowWidth >= 1024) return 4; // Desktop Small
    if (windowWidth >= 768) return 3; // Tablet
    return 2; // Mobile
  };
  const priorityCount = getPriorityCount();

  const specialPriceFromCheck = prices?.special_from
    ? Date.now() > new Date(prices?.special_from?.date).getTime()
    : true;

  const specialPriceToCheck = prices?.special_to
    ? Date.now() < new Date(prices?.special_to?.date).getTime()
    : true;

  const showSpecialPrice = specialPriceFromCheck && specialPriceToCheck;

  let isProductSalable = false;

  if (inventoryData) {
    const { qty, backorderAllowed, canPreOrder, onDemandAllowed, promises } = inventoryData;

    const onHandPromise = promises.find((promise) => promise.type === 'onHandPromise');
    const dropShipPromise = promises.find((promise) => promise.type === 'dropShipPromise');
    const backOrderPromise = promises.find((promise) => promise.type === 'backOrderPromise');
    const preOrderPromise = promises.find((promise) => promise.type === 'preOrderPromise');
    const orderOnDemandPromise = promises.find(
      (promise) => promise.type === 'orderOnDemandPromise'
    );

    const isOnHand = qty > 0;
    const showOnHand = isOnHand && onHandPromise;
    const canBeDropShipped = false;

    const showDropShip = canBeDropShipped && dropShipPromise;
    const showBackOrder = backorderAllowed && backOrderPromise;
    const showPreOrder = canPreOrder && preOrderPromise;
    const showOrderOnDemand = onDemandAllowed && orderOnDemandPromise;

    isProductSalable =
      showOnHand || showDropShip || showBackOrder || showPreOrder || showOrderOnDemand
        ? true
        : false;
  }

  const handleQuantityChange = (e: React.ChangeEvent<HTMLInputElement>, id: string) => {
    const value = Number(e.target.value);
    if (value === 0) {
      setProductsToAdd({
        id,
        quantity: 1
      });
      return;
    }

    setProductsToAdd({
      id,
      quantity: value
    });
  };

  const resetQuantities = () => {
    setProductsToAdd({
      id: id,
      quantity: 1
    });
  };

  return (
    <>
      <li className={`md:px-4 ${viewMode === 'list' ? viewModeListClasses : viewModeGridClasses}`}>
        <Link
          className={clsx(
            'relative inline-block aspect-square w-full border border-slate-500',
            viewMode === 'grid' ? 'md:mb-4' : ''
          )}
          href={`/portal/product/${id}`}
        >
          {image && image.media_url && (
            <Image
              alt={name}
              className={clsx('relative h-full object-contain')}
              src={image.media_url}
              fill
              priority={index < priorityCount}
              sizes="(min-width: 768px) 33vw, (min-width: 640px) 50vw, 100vw"
            />
          )}
        </Link>
        <div className={clsx('', viewMode === 'grid' ? 'md:mb-2' : '')}>
          <Link className="" href={`/portal/product/${id}`}>
            <h3 className="mr-4 line-clamp-2 flex-grow font-semibold tracking-tight">{name}</h3>
          </Link>
          <div>{id}</div>
          <ProductInventory inventoryData={inventoryData} />
        </div>
        <div
          className={clsx(
            'col-span-full mb-2 h-12 w-full',
            viewMode === 'grid' ? 'mt-auto' : 'md:col-span-1 md:max-w-[320px]'
          )}
        >
          <div className="flex items-center justify-between font-medium">
            <div>
              {intl.formatMessage({
                id: 'pricing.netPrice.label',
                defaultMessage: 'Net Price'
              })}
            </div>
            <div className="flex items-center">
              {prices?.special && showSpecialPrice ? (
                <Price
                  className="text-sm font-normal leading-6 text-gray-400 line-through"
                  amount={
                    prices?.default
                      ? discount > 0
                        ? (
                            Number(prices.default) -
                            (Number(prices.default) * discount) / 100
                          ).toFixed(2)
                        : prices.default
                      : '0'
                  }
                  currencyCode={currency}
                />
              ) : (
                <Price
                  className=""
                  amount={
                    prices?.default
                      ? discount > 0
                        ? (
                            Number(prices.default) -
                            (Number(prices.default) * discount) / 100
                          ).toFixed(2)
                        : prices.default
                      : '0'
                  }
                  currencyCode={currency}
                />
              )}
              {prices?.special && showSpecialPrice ? (
                <Price
                  className="ml-2"
                  amount={
                    prices?.special
                      ? discount > 0
                        ? (
                            Number(prices.special) -
                            (Number(prices.special) * discount) / 100
                          ).toFixed(2)
                        : prices.special
                      : '0'
                  }
                  currencyCode={currency}
                />
              ) : null}
            </div>
          </div>
          {prices?.msrp && (
            <div className="flex items-center justify-between">
              <div>
                {intl.formatMessage({
                  id: 'pricing.msrp.label',
                  defaultMessage: 'MSRP'
                })}
              </div>
              <div className="flex gap-x-2">
                <Price className="" amount={prices.msrp} currencyCode={currency} />
              </div>
            </div>
          )}
        </div>

        <div
          className={clsx(
            'col-span-2 mb-2 gap-2 ',
            viewMode === 'grid'
              ? 'grid grid-cols-[1fr_64px]'
              : 'grid w-full grid-cols-[1fr_64px] flex-col md:col-span-1 md:flex'
          )}
        >
          <QuantityStepper
            handleChange={handleQuantityChange}
            id={id}
            value={productsToAdd.quantity}
            availableForSale={isProductSalable}
          />

          <Suspense fallback={null}>
            <AddToCart
              availableForSale={isProductSalable}
              productsToAdd={[productsToAdd]}
              afterSubmit={resetQuantities}
              short={true}
            />
          </Suspense>
        </div>
        <div
          className={clsx(
            'col-span-full gap-2',
            viewMode === 'grid'
              ? 'grid grid-cols-[32px_1fr]'
              : 'grid grid-cols-[32px_1fr] md:col-span-1 md:flex md:flex-col md:items-end md:gap-4'
          )}
        >
          {collectionId ? (
            <RemoveFromCollection
              productId={id}
              collectionId={collectionId}
              collectionProductIds={collectionProductIds ?? []}
            />
          ) : (
            <AddToCollection productId={id} />
          )}
          <Link
            className={clsx('btn btn-secondary w-full', viewMode === 'grid' ? '' : '')}
            href={`/portal/product/${id}`}
          >
            <span>
              {intl.formatMessage({
                id: 'product.viewDetails.label',
                defaultMessage: 'View details'
              })}
            </span>
          </Link>
        </div>
      </li>
    </>
  );
}
