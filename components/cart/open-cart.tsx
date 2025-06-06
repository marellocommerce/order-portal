'use client';

import { ShoppingCartIcon } from 'lucide-react';
import clsx from 'clsx';
import { useIntl } from 'react-intl';

export default function OpenCart({
  className,
  quantity,
  cartLabel
}: {
  className?: string;
  quantity?: number;
  cartLabel?: string;
}) {
  const intl = useIntl();
  return (
    <div className="relative flex items-center justify-center gap-x-4">
      <ShoppingCartIcon className={clsx('h-6 shrink-0 text-white ', className)} />

      {cartLabel ? (
        <div className="grid gap-x-1 text-start text-white">
          <span className="truncate text-sm leading-4 md:text-base md:leading-normal">
            {cartLabel}
          </span>
          <span className="shrink-0 text-xs md:text-sm md:leading-4">
            {intl.formatMessage(
              {
                id: 'shoppingList.totalItems',
                defaultMessage: `{count, plural, =0 {0 Items} one {# Item} other {# Items}}`
              },
              { count: quantity || 0 }
            )}
          </span>
        </div>
      ) : null}
    </div>
  );
}
