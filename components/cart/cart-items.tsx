import type { CartItem } from 'lib/marello/types';
import Item from 'components/cart/item';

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
  return (
    <div className="flex flex-col gap-y-4 lg:p-4">
      <div className="mb-1 hidden grid-cols-[3fr_0.75fr_0.75fr_200px_1fr_24px] gap-x-6 font-thin md:grid">
        <div>
          <span className="font-medium">Item</span>
        </div>
        <div>
          <span className="font-medium">Unit</span>
        </div>
        <div className="text-right">
          <span className="font-medium">Net Price</span>
        </div>
        <div className="flex justify-center pr-10">
          <span className="font-medium">Quantity</span>
        </div>
        <div className="text-right">
          <span className="font-medium">Total Price</span>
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
