'use client';

import { useState, useEffect } from 'react';
import { RemoveCartButton } from './remove-cart-button';
import { EditCartButton } from './edit-cart-button';
import { SetCurrentCartButton } from './set-current-cart-button';
import clsx from 'clsx';
import { Cart } from 'lib/marello/types';
import LoadingDots from 'components/loading-dots';
import { CreateCart } from './create-cart';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useIntl } from 'react-intl';

export default function CartList({ closeCart }: { closeCart: () => void }) {
  const [carts, setCarts] = useState<Cart[]>([]);
  const [isFetchingCarts, setIsFetchingCarts] = useState<Boolean>(false);
  const [recentlyUpdatedId, setRecentlyUpdatedId] = useState<string | null>(null);
  const [recentlyCreatedId, setRecentlyCreatedId] = useState<string | null>(null);
  const router = useRouter();
  const intl = useIntl();
  useEffect(() => {
    setIsFetchingCarts(true);
    async function fetchCarts() {
      const res = await fetch('/api/carts');
      const data = await res.json();
      setCarts(data);
    }

    fetchCarts().then(() => {
      setIsFetchingCarts(false);
    });
  }, []);
  console.log(carts);
  if (isFetchingCarts) {
    return (
      <div className="flex h-full items-center justify-center transition-opacity">
        Loading shopping lists
        <LoadingDots className="h-2 w-2 bg-black" />
      </div>
    );
  }

  if (!carts || carts.length === 0) {
    return null;
  }

  const handleCreateCart = (cartId: string, cartLabel: string) => {
    setRecentlyCreatedId(cartId);
    setCarts((prevCarts) => {
      return [
        ...prevCarts,
        {
          id: cartId,
          label: cartLabel,
          current: false,
          totalQuantity: 0, // Assuming new cart starts with 0 items
          totalItems: 0 // Assuming new cart starts with 0 items
        }
      ];
    });

    setTimeout(() => setRecentlyCreatedId(null), 3000); // Reset after 3s
  };

  const handleRemoveCart = (cartId: string) => {
    setCarts((prevCarts) => prevCarts.filter((cart) => cart.id !== cartId));
  };

  const handleSetCurrent = (cartId: string) => {
    setRecentlyUpdatedId(cartId);
    setCarts((prevCarts) =>
      prevCarts?.map((cart) =>
        cart.id === cartId ? { ...cart, current: true } : { ...cart, current: false }
      )
    );

    setTimeout(() => setRecentlyUpdatedId(null), 3000); // Reset after 3s
  };

  const handleEditCart = (cartId: string, cartLabel: string) => {
    setCarts((prevCarts) =>
      prevCarts?.map((cart) => (cart.id === cartId ? { ...cart, label: cartLabel } : cart))
    );
  };

  const handleCardClick = (cartId: string) => {
    closeCart();
    router.push(`/portal/cart/${cartId}`);
  };

  return (
    <>
      <div className="flex flex-col gap-4 overflow-y-auto">
        {carts.map((cart: Cart) => (
          <div
            key={cart.id}
            className={clsx(
              'relative flex cursor-pointer flex-col items-start gap-y-2 rounded-lg p-4',
              {
                'order-1 bg-blue-100': cart.current === true,
                'order-2 bg-slate-100 hover:bg-blue-100': cart.current === false,
                'animate-highlight-flash': recentlyUpdatedId === cart.id,
                'animate-highlight-flash-success': recentlyCreatedId === cart.id
              }
            )}
            onClick={() => handleCardClick(cart.id)}
          >
            <div className="grid w-full grid-cols-[3fr_1fr] items-start">
              <h3 className="truncate text-lg font-semibold">{cart.label}</h3>
              <div className="flex h-7 items-center justify-end gap-x-1">
                <SetCurrentCartButton cart={cart} onSetCurrent={handleSetCurrent} />
                <EditCartButton cart={cart} onEditCart={handleEditCart} />
                {cart.current === false ? (
                  <RemoveCartButton cartId={cart.id} onRemoveCart={handleRemoveCart} />
                ) : null}
              </div>
            </div>
            <div className="flex w-full items-center gap-x-2">
              <span>
                {intl.formatMessage(
                  {
                    id: 'shoppingList.totalItems',
                    defaultMessage: `{count, plural, =0 {0 Items} one {# Item} other {# Items}}`
                  },
                  { count: cart.totalQuantity }
                )}
              </span>
            </div>
          </div>
        ))}
      </div>
      <CreateCart onCreateCart={handleCreateCart} />
    </>
  );
}
