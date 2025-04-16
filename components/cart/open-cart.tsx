import { ShoppingCartIcon } from 'lucide-react';
import clsx from 'clsx';

export default function OpenCart({
  className,
  quantity,
  cartLabel
}: {
  className?: string;
  quantity?: number;
  cartLabel?: string;
}) {
  return (
    <div className="relative flex items-center justify-center gap-x-4">
      <ShoppingCartIcon
        className={clsx(
          'h-6 shrink-0 text-white transition-all ease-in-out hover:scale-110 ',
          className
        )}
      />

      {cartLabel ? (
        <span className="hidden truncate text-start text-white lg:block">{cartLabel}</span>
      ) : null}

      {quantity ? (
        <div className="absolute right-0 top-0 -mr-2 -mt-2 h-4 w-4 rounded bg-blue-600 text-[11px] font-medium text-white">
          {quantity}
        </div>
      ) : null}
    </div>
  );
}
