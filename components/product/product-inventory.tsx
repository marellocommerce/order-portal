import { BalancedInventory, InventoryData, Supplier } from 'lib/marello/types';

export function ProductInventory({ inventoryData }: { inventoryData: InventoryData }) {
  const fallback = {
    type: 'fallback',
    code: 'fallback',
    label: 'Not currently available',
    minDays: 0,
    maxDays: 0
  };

  if (!inventoryData)
    return (
      <span className="flex items-center gap-x-2">
        <span className={`inline-block h-4 w-4 rounded-full bg-red-500 py-1`}></span>
        {fallback.label}
      </span>
    );

  const { qty, backorderAllowed, canPreOrder, onDemandAllowed, preOrderDateTime, promises } =
    inventoryData;

  const onHandPromise = promises.find((promise) => promise.type === 'onHandPromise');
  const dropShipPromise = promises.find((promise) => promise.type === 'dropShipPromise');
  const backOrderPromise = promises.find((promise) => promise.type === 'backOrderPromise');
  const preOrderPromise = promises.find((promise) => promise.type === 'preOrderPromise');
  const orderOnDemandPromise = promises.find((promise) => promise.type === 'orderOnDemandPromise');

  const isOnHand = qty > 0;
  const showOnHand = isOnHand && onHandPromise;
  const canBeDropShipped = false;
  // suppliers &&
  // suppliers.length > 0 &&
  // suppliers.some((supplier) => supplier.attributes.canDropship === true);
  const showDropShip = canBeDropShipped && dropShipPromise;
  const showBackOrder = backorderAllowed && backOrderPromise;
  const showPreOrder = canPreOrder && preOrderPromise;
  const showOrderOnDemand = onDemandAllowed && orderOnDemandPromise;
  const preOrdersDatetime = preOrderDateTime ? preOrderDateTime.date : null;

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
            ${showOnHand || showDropShip ? 'bg-green-600' : showBackOrder || showPreOrder || showOrderOnDemand ? 'bg-blue-500' : 'bg-red-500'}`}
          ></span>
          {promiseToShow?.label}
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
