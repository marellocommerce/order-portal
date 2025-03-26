'use client';

import { AddToCart } from 'components/cart/add-to-cart';
import { useState } from 'react';
import Price from 'components/price';
import Prose from 'components/prose';
import { Variant, ProductToAdd, Product } from 'lib/marello/types';
import { Fragment, Suspense } from 'react';
import { VariantSelector } from './variant-selector';
import { QuantityStepper } from './quantity-stepper';
import { ProductInventory } from './product-inventory';
import Link from 'next/link';

export function ProductVariants({ variants, currency }: { variants: Product[]; currency: string }) {
  if (!variants) {
    return null;
  }

  // Variants always have a SKU and Est. shipping
  let gridColumns = 2;

  const hasDefaultPrice = variants.find((variant: Product) => variant.prices?.defaultPrice)?.prices
    ?.defaultPrice;
  const hasMsrpPrice = variants.find((variant: Product) => variant.prices?.msrpPrice)?.prices
    ?.msrpPrice;

  const customAttributes = variants.find(
    (variant: Product) => variant.variantFieldValues
  )?.variantFieldValues;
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

  const gridClass = `grid items-center gap-2`;
  const gridColumnsStyle = `repeat(${gridColumns}, minmax(0, 1fr)) 156px`;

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
    <div className="col-span-full">
      <h2 className="mb-4 text-3xl font-thin uppercase">Variants</h2>
      <div className="flex flex-col gap-2 font-light">
        <div
          className={`${gridClass} font-medium`}
          style={{ gridTemplateColumns: gridColumnsStyle }}
        >
          <div>SKU</div>
          {customAttributes
            ? customAttributes.map((attribute: any) => (
                <div key={attribute.id}>{attribute.id ? attribute.id.split('_')[0] : null}</div>
              ))
            : null}
          {hasDefaultPrice ? <div>Price</div> : null}
          {hasDefaultPrice ? <div>MSRP</div> : null}
          <div>Est. Shipping</div>
          <div className="sr-only">Quantity</div>
        </div>
        {variants.map((variant: Product) => {
          const { id, prices, balancedInventory, inventoryItem, suppliers, variantFieldValues } =
            variant;
          const price = prices?.specialPrice || prices?.defaultPrice;
          const msrpPrice = prices?.msrpPrice;
          const quantity =
            productsToAdd.find((product: ProductToAdd) => product.id === id)?.quantity || 0;

          return (
            <div key={id} className={gridClass} style={{ gridTemplateColumns: gridColumnsStyle }}>
              <span className="">{id}</span>
              {variantFieldValues
                ? variantFieldValues.map((attribute: any) => (
                    <span className="capitalize" key={attribute.id}>
                      {attribute.value}
                    </span>
                  ))
                : null}
              {hasDefaultPrice ? (
                <span className="font-medium">
                  {price ? <Price amount={price} currencyCode={currency} /> : null}
                </span>
              ) : null}
              {hasMsrpPrice ? (
                <span>
                  {msrpPrice ? <Price amount={msrpPrice} currencyCode={currency} /> : null}
                </span>
              ) : null}
              <ProductInventory
                balancedInventory={balancedInventory}
                inventoryItem={inventoryItem}
                suppliers={suppliers}
              />
              <QuantityStepper handleChange={handleQuantityChange} id={id} value={quantity} />
            </div>
          );
        })}
      </div>
      <div className="mt-4 flex justify-end pt-4">
        <AddToCart
          availableForSale={true}
          productsToAdd={productsToAdd}
          afterSubmit={resetQuantities}
        />
      </div>
    </div>
  );
}
