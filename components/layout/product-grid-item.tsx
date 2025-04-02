import Grid from 'components/grid';
import { Product, ProductToAdd } from 'lib/marello/types';
import Link from 'next/link';
import Image from 'next/image';
import clsx from 'clsx';
import Price from 'components/price';
import { useState, Suspense } from 'react';
import { ProductInventory } from 'components/product/product-inventory';
import { QuantityStepper } from 'components/product/quantity-stepper';
import { AddToCart } from 'components/cart/add-to-cart';

export default function ProductGridItem({
  product,
  currency,
  viewMode
}: {
  product: Product;
  currency: string;
  viewMode: string;
}) {
  const viewModeListClasses = 'grid grid-cols-[160px_auto] h-full col-span-full';
  const viewModeGridClasses = 'flex flex-col h-full';

  if (!product) return;

  const { id, prices, imagePath, name, balancedInventory, inventoryItem, suppliers } = product;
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
      <li className={`p-4 ${viewMode === 'list' ? viewModeListClasses : viewModeGridClasses}`}>
        <Link
          className="relative inline-block aspect-square w-full border border-slate-500"
          href={`/dashboard/product/${id}`}
        >
          {imagePath && (
            <Image
              alt={name}
              className={clsx('relative h-full object-contain')}
              src={imagePath}
              fill
              sizes="(min-width: 768px) 33vw, (min-width: 640px) 50vw, 100vw"
            />
          )}
        </Link>
        <div className={`mt-6 flex h-full ${viewMode === 'grid' ? 'flex-col' : ''}`}>
          <div className="mb-6">
            <Link className="" href={`/dashboard/product/${id}`}>
              <h3 className="mr-4 line-clamp-2 flex-grow font-semibold tracking-tight">{name}</h3>
            </Link>
            <div>{id}</div>
            <ProductInventory
              inventoryItem={inventoryItem}
              balancedInventory={balancedInventory}
              suppliers={suppliers}
            />
          </div>
          <div className="mb-2 mt-auto h-12">
            <div className="flex items-center justify-between font-medium">
              <div>Your price</div>
              <div className="flex gap-x-2">
                {prices?.specialPrice ? (
                  <Price
                    className="text-sm font-normal leading-6 text-gray-400 line-through"
                    amount={prices?.defaultPrice}
                    currencyCode={currency}
                  />
                ) : (
                  <Price className="" amount={prices?.defaultPrice} currencyCode={currency} />
                )}
                {prices?.specialPrice ? (
                  <Price className="ml-2" amount={prices?.specialPrice} currencyCode={currency} />
                ) : null}
              </div>
            </div>
            {prices?.msrpPrice && (
              <div className="flex items-center justify-between">
                <div>MSRP</div>
                <div className="flex gap-x-2">
                  <Price className="" amount={prices.msrpPrice} currencyCode={currency} />
                </div>
              </div>
            )}
          </div>

          <div className="mb-2 grid grid-cols-[1fr_64px] gap-x-2">
            <QuantityStepper
              handleChange={handleQuantityChange}
              id={id}
              value={productsToAdd.quantity}
            />

            <Suspense fallback={null}>
              <AddToCart
                availableForSale={true}
                productsToAdd={[productsToAdd]}
                afterSubmit={resetQuantities}
                label={'Add'}
              />
            </Suspense>
          </div>

          <Link className="btn btn-secondary w-full" href={`/dashboard/product/${id}`}>
            <span>View details</span>
          </Link>
        </div>
      </li>
    </>
  );
}
