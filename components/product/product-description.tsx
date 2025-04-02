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
  if (!product) return null;

  const { id, prices, name, balancedInventory, inventoryItem, suppliers } = product;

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
      <h1 className="mb-4 text-4xl font-thin uppercase">{name}</h1>
      <div className="grid grid-cols-2 gap-x-6">
        <ul className="flex flex-col gap-y-2 p-4 text-xl">
          {id && (
            <li className="flex justify-between">
              <span className="font-medium">SKU</span>
              <span>{id}</span>
            </li>
          )}
          {prices?.msrpPrice && (
            <li className="flex justify-between">
              <span className="font-medium">MSRP</span>
              <Price amount={prices?.msrpPrice} currencyCode={currency} />
            </li>
          )}
        </ul>

        <div className="flex flex-col gap-y-4 rounded-lg bg-slate-100 p-4">
          <div className="flex justify-between text-xl">
            <span className="font-semibold">Shipping</span>
            <ProductInventory
              inventoryItem={inventoryItem}
              balancedInventory={balancedInventory}
              suppliers={suppliers}
            />
          </div>

          {prices?.defaultPrice ? (
            <div className="flex justify-between text-2xl font-semibold">
              <span>Net Price</span>
              <Price amount={prices?.defaultPrice} currencyCode={currency} />
            </div>
          ) : null}

          <div className="grid grid-cols-2 gap-x-4">
            <QuantityStepper
              handleChange={handleQuantityChange}
              id={id}
              value={productsToAdd.quantity}
              isProductPage={true}
            />

            <Suspense fallback={null}>
              <AddToCart
                availableForSale={true}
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
