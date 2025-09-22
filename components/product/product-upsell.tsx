'use client';

import { AddToCart } from 'components/cart/add-to-cart';
import { useState } from 'react';
import Price from 'components/price';
import Prose from 'components/prose';
import { Variant, ProductToAdd, Product } from 'lib/marello/types';
import { ChevronDownIcon } from 'lucide-react';
import { Fragment, Suspense } from 'react';
import { QuantityStepper } from './quantity-stepper';
import { ProductInventory } from './product-inventory';
import Link from 'next/link';
import { useIntl } from 'react-intl';
import clsx from 'clsx';
import { AddToCollection } from 'components/customer/collections/add-to-collection';

type ExpandedState = Record<string, boolean>;

export function ProductUpsell({
  parentId,
  products,
  currency,
  discount
}: {
  parentId: string;
  products: Product[];
  currency: string;
  discount: number;
}) {
  if (!products) {
    return null;
  }

  const intl = useIntl();
  // Products always have an Est. shipping
  let gridColumns = 1;

  const hasDefaultPrice = products.find((product: Product) => product.prices?.default);
  const hasMsrpPrice = products.find((product: Product) => product.prices?.msrp);

  const hasUnit = products.find((product: Product) => product.inventoryData?.productUnit);

  // const customAttributes = products.find((product: Product) => product.attributes)?.attributes;
  // const customAttributesCount = customAttributes?.length;

  // if (customAttributesCount) {
  //   gridColumns += customAttributesCount;
  // }

  if (hasDefaultPrice) {
    gridColumns++;
  }
  if (hasMsrpPrice) {
    gridColumns++;
  }

  if (hasUnit) {
    gridColumns++;
  }

  const gridClass = `grid items-start gap-1 md:gap-6`;

  const [productsToAdd, setProductsToAdd] = useState<ProductToAdd[]>([]);
  const [expandedItems, setExpandedItems] = useState<ExpandedState>({});

  const toggleItem = (id: string) => {
    setExpandedItems((prev) => ({
      ...prev,
      [id]: !prev[id] // toggle only this one
    }));
  };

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
    <div id="upsell" className="col-span-full scroll-mt-24 border-b border-slate-500 md:pb-8">
      <h2 className="mb-4 text-xl uppercase md:mb-8 md:text-3xl">
        {intl.formatMessage({
          id: 'product.upsell.title',
          defaultMessage: 'Upsell Products'
        })}
      </h2>
      <div className="flex flex-col md:gap-4">
        <div
          className={`hidden items-center font-medium [grid-template-columns:400px_repeat(var(--grid-columns,1),minmax(0,1fr))_156px_112px] md:grid md:gap-6`}
          style={{ '--grid-columns': gridColumns } as React.CSSProperties}
        >
          <div>Item</div>
          {/* {customAttributes
            ? customAttributes.map((attribute: any) => (
                <div key={attribute.name}>{attribute.name}</div>
              ))
            : null} */}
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
        {products.map((product: Product) => {
          const { id, prices, inventoryData, name, image, variantAttributes } = product;
          const price = prices?.special || prices?.default;
          const priceWithDiscount =
            discount > 0 ? (Number(price) - (Number(price) * discount) / 100).toFixed(2) : price;
          const msrpPrice = prices?.msrp;
          const quantity =
            productsToAdd.find((product: ProductToAdd) => product.id === id)?.quantity || 0;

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
              key={id}
              className={`${gridClass} border-t border-slate-500 py-4 text-sm md:border-none md:py-0 md:text-base md:[grid-template-columns:400px_repeat(var(--grid-columns,1),minmax(0,1fr))_156px_112px]`}
              style={{ '--grid-columns': gridColumns } as React.CSSProperties}
            >
              <div className="col-span-full grid grid-cols-[64px_1fr] gap-2 md:col-span-1">
                <Link href={`/portal/product/${id}`}>
                  {image ? (
                    <img
                      src={image?.media_url || ''}
                      alt={name}
                      className="h-16 w-16 border-[0.5px] border-slate-500 object-contain"
                    />
                  ) : (
                    <div className="h-16 w-16 rounded-md bg-gray-200" />
                  )}
                </Link>
                <div className="flex flex-col gap-1 md:gap-0">
                  <span className="flex justify-between font-bold md:font-thin">{name}</span>
                  <span className="flex justify-between text-sm">{id}</span>
                  {variantAttributes && variantAttributes.length > 0 ? (
                    <>
                      <div
                        className={
                          expandedItems[id] ? 'flex flex-col' : 'flex flex-col gap-1 md:hidden'
                        }
                      >
                        {variantAttributes.map((attribute: any) => {
                          return (
                            <div
                              key={attribute?.name}
                              className="flex justify-between text-sm md:justify-start"
                            >
                              <span className="font-medium md:font-thin">{attribute?.name}</span>
                              <span className="hidden md:block">:&nbsp;</span>
                              <span>{attribute?.value}</span>
                            </div>
                          );
                        })}
                      </div>
                      <button
                        className="hidden items-center text-sm text-blue-500 md:flex"
                        type="button"
                        onClick={() => toggleItem(id)}
                      >
                        {expandedItems[id]
                          ? intl.formatMessage({
                              id: 'shoppingList.item.hideDetails',
                              defaultMessage: 'Hide details'
                            })
                          : intl.formatMessage({
                              id: 'shoppingList.item.showDetails',
                              defaultMessage: 'Show details'
                            })}
                        <ChevronDownIcon
                          className={`ml-1 h-4 w-4 transition-all ${expandedItems[id] ? '-rotate-180' : ''}`}
                        />
                      </button>
                    </>
                  ) : null}
                </div>
              </div>
              {hasMsrpPrice ? (
                <span
                  className={clsx(
                    '',
                    msrpPrice
                      ? 'flex justify-between pl-[72px] md:pl-0'
                      : 'hidden justify-between md:flex'
                  )}
                >
                  <span className="font-medium md:hidden">
                    {intl.formatMessage({
                      id: 'pricing.msrp.label',
                      defaultMessage: 'MSRP'
                    })}
                  </span>
                  {msrpPrice ? <Price amount={msrpPrice} currencyCode={currency} /> : null}
                </span>
              ) : null}
              <div className="flex justify-between pl-[72px] md:pl-0">
                <span className="font-medium md:hidden">
                  {intl.formatMessage({
                    id: 'product.inventory.estimatedShipping.label',
                    defaultMessage: 'Est. Shipping'
                  })}
                </span>
                <ProductInventory inventoryData={inventoryData} />
              </div>
              {productUnit ? (
                <span className="flex justify-between pl-[72px] md:pl-0">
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
                <span className="flex justify-between pl-[72px] font-medium md:pl-0">
                  <span className="md:hidden">
                    {intl.formatMessage({
                      id: 'pricing.netPrice.label',
                      defaultMessage: 'Net Price'
                    })}
                  </span>
                  {price ? <Price amount={priceWithDiscount} currencyCode={currency} /> : null}
                </span>
              ) : null}
              <div className="my-1 grid grid-cols-[1fr_64px] gap-2 pl-[72px] md:my-0 md:grid-cols-1 md:pl-0">
                <QuantityStepper
                  handleChange={handleQuantityChange}
                  id={id}
                  value={quantity}
                  availableForSale={isProductSalable}
                />
                <div className="md:hidden">
                  <AddToCart
                    availableForSale={true}
                    productsToAdd={productsToAdd.filter(
                      (product: ProductToAdd) => product.id === id
                    )}
                    short={true}
                    afterSubmit={resetQuantities}
                  />
                </div>
              </div>
              <div className="grid grid-cols-[32px_1fr] gap-2 pl-[72px] md:pl-0">
                <AddToCollection productId={id} />
                {id !== parentId ? (
                  <Link href={`/portal/product/${id}`} className="btn btn-secondary">
                    {intl.formatMessage({
                      id: 'product.view.label',
                      defaultMessage: 'View'
                    })}
                  </Link>
                ) : null}
              </div>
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
