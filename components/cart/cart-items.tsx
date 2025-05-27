'use client';

import type { CartItem } from 'lib/marello/types';
import Item from 'components/cart/item';
import { useIntl } from 'react-intl';

export default function CartItems({
  items,
  cartId,
  discount,
  handleDeleteItem,
  handleQuantityChange
}: {
  items: CartItem[];
  cartId: string;
  discount: number;
  handleDeleteItem: (cartItemId: string) => void;
  handleQuantityChange: (e: React.ChangeEvent<HTMLInputElement>, id: string) => void;
}) {
  const intl = useIntl();

  return (
    <div className="flex flex-col gap-y-4 border-y border-slate-500 pt-4 md:border-none lg:p-4">
      <div className="mb-1 hidden grid-cols-[3fr_1.5fr_200px_1fr_24px] gap-x-6 font-thin md:grid">
        <div>
          <span className="font-medium">Item</span>
        </div>
        <div className="text-right">
          <span className="font-medium">
            {intl.formatMessage({
              id: 'pricing.netPrice.label',
              defaultMessage: 'Net Price'
            })}
          </span>
        </div>
        <div className="flex justify-center pr-10">
          <span className="font-medium">
            {intl.formatMessage({
              id: 'quantity',
              defaultMessage: 'Quantity'
            })}
          </span>
        </div>
        <div className="text-right">
          <span className="font-medium">
            {intl.formatMessage({
              id: 'pricing.totalPrice.label',
              defaultMessage: 'Total Price'
            })}
          </span>
        </div>
      </div>
      {items.map((item: CartItem) => {
        return (
          <Item
            key={item.id}
            item={item}
            cartId={cartId}
            handleDeleteItem={handleDeleteItem}
            handleQuantityChange={handleQuantityChange}
            discount={discount}
          />
        );
      })}
    </div>
  );
}
