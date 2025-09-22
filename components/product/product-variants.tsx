'use client';

import { AddToCart } from 'components/cart/add-to-cart';
import { useState } from 'react';
import Price from 'components/price';
import Prose from 'components/prose';
import { Variant, ProductToAdd, Product } from 'lib/marello/types';
import { Fragment, Suspense } from 'react';
import { QuantityStepper } from './quantity-stepper';
import { ProductInventory } from './product-inventory';
import Link from 'next/link';
import { useIntl } from 'react-intl';

export function ProductVariants({
  parentId,
  variants,
  currency,
  discount
}: {
  parentId: string;
  variants: Product[];
  currency: string;
  discount: number;
}) {
  if (!variants) {
    return null;
  }

  const intl = useIntl();
  // Variants always have a SKU and Est. shipping
  let gridColumns = 2;

  const hasDefaultPrice = variants.find((variant: Product) => variant.prices?.default);
  const hasMsrpPrice = variants.find((variant: Product) => variant.prices?.msrp);

  const hasUnit = variants.find((variant: Product) => variant.inventoryData?.productUnit);

  // Sort variants based on if the parent ID matches variant SKU
  const orderedVariants = variants.sort((a: Product, b: Product) => {
    if (a.sku === parentId) return -1;
    if (b.sku === parentId) return 1;
    return 0;
  });

  const customAttributes = variants.find((variant: Product) => variant.attributes)?.attributes;
  const customAttributesCount = customAttributes?.length;

  if (customAttributesCount) {
    gridColumns += customAttributesCount;
  }

  if (hasDefaultPrice) {
    gridColumns++;
  }
  if (hasMsrpPrice) {
    gridColumns++;
  }

  if (hasUnit) {
    gridColumns++;
  }

  const gridClass = `grid items-center gap-2 md:gap-6`;

  const [productsToAdd, setProductsToAdd] = useState<ProductToAdd[]>([]);

  const handleQuantityChange = (e: React.ChangeEvent<HTMLInputElement>, id: string) => {
    const value = Number(e.target.value);

    if (value === 0) {
      const newProductsToAdd = productsToAdd.filter((product: ProductToAdd) => product.id !== id);
      setProductsToAdd(newProductsToAdd);
      return;
    }

    const productExists = productsToAdd.some((product: ProductToAdd) => product.id === id);

    if (!productExists) {
      setProductsToAdd([...productsToAdd, { id, quantity: value }]);
      return;
    }

    const newProductsToAdd = productsToAdd.map((product: ProductToAdd) => {
      if (product.id === id) {
        return { ...product, quantity: value };
      }

      return product;
    });

    setProductsToAdd(newProductsToAdd);
  };

  const resetQuantities = () => {
    setProductsToAdd([]); // Reset quantities after form submission
  };

  return (
    <div id="variants" className="col-span-full scroll-mt-24 border-b border-slate-500  pb-8">
      <h2 className="mb-4 text-xl uppercase md:mb-8 md:text-3xl">
        {intl.formatMessage({
          id: 'product.variants.title',
          defaultMessage: 'Variants'
        })}
      </h2>
      <div className="flex flex-col gap-4 md:gap-2">
        <div
          className={`hidden items-center font-medium [grid-template-columns:repeat(var(--grid-columns,1),minmax(0,1fr))_156px_112px] md:grid md:gap-6`}
          style={{ '--grid-columns': gridColumns } as React.CSSProperties}
        >
          <div>SKU</div>
          {customAttributes
            ? customAttributes.map((attribute: any) => (
                <div key={attribute.name}>{attribute.name}</div>
              ))
            : null}
          {hasMsrpPrice ? (
            <div>
              {intl.formatMessage({
                id: 'pricing.msrp.label',
                defaultMessage: 'MSRP'
              })}
            </div>
          ) : null}
          <div>
            {intl.formatMessage({
              id: 'product.inventory.estimatedShipping.label',
              defaultMessage: 'Shipping'
            })}
          </div>
          {hasUnit ? (
            <div>{intl.formatMessage({ id: 'product.unit.label', defaultMessage: 'Unit' })}</div>
          ) : null}
          {hasDefaultPrice ? (
            <div>
              {intl.formatMessage({
                id: 'pricing.netPrice.label',
                defaultMessage: 'Net Price'
              })}
            </div>
          ) : null}
          <div className="sr-only">
            {intl.formatMessage({
              id: 'quantity',
              defaultMessage: 'Quantity'
            })}
          </div>
          <div className="sr-only">
            {intl.formatMessage({
              id: 'product.view.label',
              defaultMessage: 'View'
            })}
          </div>
        </div>
        {orderedVariants.map((variant: Product) => {
          const { sku, prices, inventoryData, attributes } = variant;
          const price = prices?.special || prices?.default;
          const priceWithDiscount =
            discount > 0 ? (Number(price) - (Number(price) * discount) / 100).toFixed(2) : price;
          const msrpPrice = prices?.msrp;
          const quantity =
            productsToAdd.find((product: ProductToAdd) => product.id === sku)?.quantity || 0;

          const productUnit = inventoryData?.productUnit;

          let isProductSalable = false;

          if (inventoryData) {
            const { qty, backorderAllowed, canPreOrder, onDemandAllowed, promises } = inventoryData;

            const onHandPromise = promises.find((promise) => promise.type === 'onHandPromise');
            const dropShipPromise = promises.find((promise) => promise.type === 'dropShipPromise');
            const backOrderPromise = promises.find(
              (promise) => promise.type === 'backOrderPromise'
            );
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

          return (
            <div
              key={sku}
              className={`${gridClass} text-sm md:text-base md:[grid-template-columns:repeat(var(--grid-columns,1),minmax(0,1fr))_156px_112px]`}
              style={{ '--grid-columns': gridColumns } as React.CSSProperties}
            >
              <span className="flex justify-between">
                <span className="font-medium md:hidden">SKU</span>
                {sku}
              </span>
              {attributes
                ? attributes.map((attribute: any) => (
                    <span className="flex justify-between" key={attribute.value}>
                      <span className="font-medium md:hidden">{attribute.name}</span>
                      {attribute.value}
                    </span>
                  ))
                : null}
              {hasMsrpPrice ? (
                <span className="flex justify-between">
                  <span className="font-medium md:hidden">
                    {intl.formatMessage({
                      id: 'pricing.msrp.label',
                      defaultMessage: 'MSRP'
                    })}
                  </span>
                  {msrpPrice ? <Price amount={msrpPrice} currencyCode={currency} /> : null}
                </span>
              ) : null}
              <div className="flex justify-between">
                <span className="font-medium md:hidden">
                  {intl.formatMessage({
                    id: 'product.inventory.estimatedShipping.label',
                    defaultMessage: 'Est. Shipping'
                  })}
                </span>
                <ProductInventory inventoryData={inventoryData} />
              </div>
              {productUnit ? (
                <span className="flex justify-between">
                  <span className="font-medium md:hidden">
                    {intl.formatMessage({
                      id: 'product.unit.label',
                      defaultMessage: 'Unit'
                    })}
                  </span>
                  {productUnit}
                </span>
              ) : null}
              {hasDefaultPrice ? (
                <span className="flex justify-between font-medium">
                  <span className="md:hidden">
                    {intl.formatMessage({
                      id: 'pricing.netPrice.label',
                      defaultMessage: 'Net Price'
                    })}
                  </span>
                  {price ? <Price amount={priceWithDiscount} currencyCode={currency} /> : null}
                </span>
              ) : null}
              <div className="my-1 grid grid-cols-[1fr_64px] gap-2 md:my-0 md:grid-cols-1">
                <QuantityStepper
                  handleChange={handleQuantityChange}
                  id={sku}
                  value={quantity}
                  availableForSale={isProductSalable}
                />
                <div className="md:hidden">
                  <AddToCart
                    availableForSale={true}
                    productsToAdd={productsToAdd.filter(
                      (product: ProductToAdd) => product.id === sku
                    )}
                    short={true}
                    afterSubmit={resetQuantities}
                  />
                </div>
              </div>
              {sku !== parentId ? (
                <Link href={`/portal/product/${sku}`} className="btn btn-secondary">
                  {intl.formatMessage({
                    id: 'product.view.label',
                    defaultMessage: 'View'
                  })}
                </Link>
              ) : null}
            </div>
          );
        })}
      </div>
      <div className="mt-4 hidden grid-cols-[1fr_156px] justify-end pt-4 md:grid md:pr-[136px]">
        <span></span>
        <AddToCart
          availableForSale={true}
          productsToAdd={productsToAdd}
          afterSubmit={resetQuantities}
        />
      </div>
    </div>
  );
}
