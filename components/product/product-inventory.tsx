import { BalancedInventory, InventoryItem, Supplier } from 'lib/marello/types';

export function ProductInventory({
  balancedInventory,
  inventoryItem,
  suppliers
}: {
  balancedInventory: BalancedInventory;
  inventoryItem: InventoryItem;
  suppliers: Supplier[];
}) {
  const fallback = {
    id: 'fallback',
    attributes: {
      code: 'fallback',
      denormalizedDefaultLabel: 'Not currently available'
    }
  };

  if (!balancedInventory || !inventoryItem)
    return (
      <span className="flex items-center gap-x-2">
        <span className={`inline-block h-4 w-4 rounded-full bg-red-500 py-1`}></span>
        {fallback.attributes.denormalizedDefaultLabel}
      </span>
    );
  const { quantity } = balancedInventory;
  const {
    attributes,
    onHandPromise,
    dropShipPromise,
    backOrderPromise,
    preOrderPromise,
    orderOnDemandPromise
  } = inventoryItem;

  const { backorderAllowed, canPreorder, orderOnDemandAllowed, preOrdersDatetime } = attributes;

  const isOnHand = quantity > 0;
  const showOnHand = isOnHand && onHandPromise;
  const canBeDropShipped =
    suppliers &&
    suppliers.length > 0 &&
    suppliers.some((supplier) => supplier.attributes.canDropship === true);
  const showDropShip = canBeDropShipped && dropShipPromise;
  const showBackOrder = backorderAllowed && backOrderPromise;
  const showPreOrder = canPreorder && preOrderPromise;
  const showOrderOnDemand = orderOnDemandAllowed && orderOnDemandPromise;

  const promiseToShow = showOnHand
    ? onHandPromise
    : showDropShip
      ? dropShipPromise
      : showBackOrder
        ? backOrderPromise
        : showPreOrder
          ? preOrderPromise
          : showOrderOnDemand
            ? orderOnDemandPromise
            : fallback;

  return (
    <>
      {promiseToShow ? (
        <span className="flex items-center gap-x-2">
          <span
            className={`inline-block h-4 w-4 rounded-full py-1
            ${showOnHand || showDropShip ? 'bg-emerald-500' : showBackOrder || showPreOrder || showOrderOnDemand ? 'bg-blue-500' : 'bg-red-500'}`}
          ></span>
          {promiseToShow?.attributes?.denormalizedDefaultLabel}
          {showPreOrder && preOrdersDatetime ? (
            <span className="text-xs text-gray-500">
              (
              {new Date(preOrdersDatetime).toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric',
                year: 'numeric'
              })}
              )
            </span>
          ) : null}
        </span>
      ) : null}
    </>
  );
}
