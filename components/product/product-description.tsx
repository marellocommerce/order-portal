'use client';
import { AddToCart } from 'components/cart/add-to-cart';
import Price from 'components/price';
import Prose from 'components/prose';
import { useState } from 'react';
import { Product, ProductToAdd } from 'lib/marello/types';
import { Fragment, Suspense } from 'react';
import { VariantSelector } from './variant-selector';
import { QuantityStepper } from './quantity-stepper';
import { ProductInventory } from './product-inventory';
import clsx from 'clsx';
import { useIntl } from 'react-intl';

export function ProductDescription({
  product,
  variantData,
  currency,
  discount,
  hasVariants
}: {
  product: Product | undefined;
  currency: string;
  variantData: any;
  hasVariants: boolean;
  discount: number;
}) {
  if (!product) return null;

  const { id, attributes, prices, name, inventoryData, variantAttributes } = product;
  const intl = useIntl();

  const specialPriceFromCheck = prices?.special_from
    ? Date.now() > new Date(prices?.special_from?.date).getTime()
    : true;

  const specialPriceToCheck = prices?.special_to
    ? Date.now() < new Date(prices?.special_to?.date).getTime()
    : true;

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

  const showSpecialPrice = specialPriceFromCheck && specialPriceToCheck;

  const [productsToAdd, setProductsToAdd] = useState<ProductToAdd>({ id: id, quantity: 1 });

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
      <h1 className="mb-4 text-4xl font-semibold uppercase">{name}</h1>
      <div className="grid gap-x-6 md:grid-cols-2">
        <ul className="row-span-2 mb-4 flex flex-col gap-y-2 md:mb-0 md:p-4 md:text-xl">
          {id && (
            <li className="flex justify-between">
              <span className="font-medium">SKU</span>
              <span>{id}</span>
            </li>
          )}
          {attributes
            ? attributes.map((attribute, index) => (
                <li key={index} className="flex justify-between">
                  <span className="font-medium">{attribute.name}</span>
                  <span>{attribute.value}</span>
                </li>
              ))
            : null}
          {prices?.msrp && (
            <li className="flex justify-between">
              <span className="font-medium">
                {intl.formatMessage({
                  id: 'pricing.msrp.label',
                  defaultMessage: 'MSRP'
                })}
                :
              </span>
              <Price amount={prices?.msrp} currencyCode={currency} />
            </li>
          )}
          {variantAttributes?.length > 0
            ? variantAttributes.map((attribute, index) => (
                <li
                  key={index}
                  className={clsx(
                    'flex justify-between',
                    index === 0 ? 'mt-2 border-t border-slate-700 pt-4' : ''
                  )}
                >
                  <span className="font-medium">{attribute.name}</span>
                  <span>{attribute.value}</span>
                </li>
              ))
            : null}
        </ul>

        <div className="flex flex-col gap-y-4 rounded-lg bg-slate-100 p-4">
          <div className="flex justify-between text-xl">
            <span className="font-semibold">
              {intl.formatMessage({
                id: 'product.inventory.shipping.label',
                defaultMessage: 'Shipping'
              })}
            </span>
            <ProductInventory inventoryData={inventoryData} />
          </div>

          {prices?.default ? (
            <div className="flex justify-between text-2xl font-semibold">
              <span>
                {intl.formatMessage({
                  id: 'pricing.netPrice.label',
                  defaultMessage: 'Net Price'
                })}
              </span>
              <div className="flex items-center">
                {prices?.special && showSpecialPrice ? (
                  <Price
                    className="text-base font-normal leading-6 text-gray-400 line-through"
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
          ) : null}

          <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-1 xl:grid-cols-2">
            <QuantityStepper
              handleChange={handleQuantityChange}
              availableForSale={isProductSalable}
              id={id}
              value={productsToAdd.quantity}
              isProductPage={true}
            />

            <Suspense fallback={null}>
              <AddToCart
                availableForSale={isProductSalable}
                productsToAdd={[productsToAdd]}
                isProductPage={true}
                afterSubmit={resetQuantities}
              />
            </Suspense>
          </div>
        </div>
      </div>
    </>
  );
}
