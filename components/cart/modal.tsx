'use client';

import clsx from 'clsx';
import { CreateCart } from 'components/cart/create-cart';
import { Dialog, Transition } from '@headlessui/react';
import { ShoppingCartIcon } from '@heroicons/react/24/outline';
import Price from 'components/price';
import { DEFAULT_OPTION } from 'lib/constants';
import type { Cart } from 'lib/shopify/types';
import { createUrl } from 'lib/utils';
import Image from 'next/image';
import Link from 'next/link';
import { Fragment, useEffect, useRef, useState } from 'react';
import CloseCart from './close-cart';
import { DeleteItemButton } from './delete-item-button';
import { EditItemQuantityButton } from './edit-item-quantity-button';
import OpenCart from './open-cart';
import { RemoveCartButton } from './remove-cart-button';
import { SetCurrentCartButton } from './set-current-cart-button';

type MerchandiseSearchParams = {
  [key: string]: string;
};

export default function CartModal({ cart }: { cart: string }) {
  const [isOpen, setIsOpen] = useState(false);
  // const quantityRef = useRef(cart?.totalQuantity);
  const openCart = () => setIsOpen(true);
  const closeCart = () => setIsOpen(false);
  const cartData = JSON.parse(cart);

  if (!cartData) {
    return null;
  }
  const { carts, cartLabel } = cartData;

  // useEffect(() => {
  //   // Open cart modal when quantity changes.
  //   if (cart?.totalQuantity !== quantityRef.current) {
  //     // But only if it's not already open (quantity also changes when editing items in cart).
  //     if (!isOpen) {
  //       setIsOpen(true);
  //     }

  //     // Always update the quantity reference
  //     quantityRef.current = cart?.totalQuantity;
  //   }
  // }, [isOpen, cart?.totalQuantity, quantityRef]);

  return (
    <>
      <div>
        <div className="flex w-64 items-center border-l border-l-white">
          <button className="p-4" aria-label="Open cart" onClick={openCart}>
            <OpenCart cartLabel={cartLabel} />
          </button>
        </div>
        <Transition show={isOpen}>
          <Dialog onClose={closeCart} className="relative z-50">
            <Transition.Child
              as={Fragment}
              enter="transition-all ease-in-out duration-300"
              enterFrom="opacity-0 backdrop-blur-none"
              enterTo="opacity-100 backdrop-blur-[.5px]"
              leave="transition-all ease-in-out duration-200"
              leaveFrom="opacity-100 backdrop-blur-[.5px]"
              leaveTo="opacity-0 backdrop-blur-none"
            >
              <div className="fixed inset-0 bg-black/30" aria-hidden="true" />
            </Transition.Child>
            <Transition.Child
              as={Fragment}
              enter="transition-all ease-in-out duration-300"
              enterFrom="translate-x-full"
              enterTo="translate-x-0"
              leave="transition-all ease-in-out duration-200"
              leaveFrom="translate-x-0"
              leaveTo="translate-x-full"
            >
              <Dialog.Panel className="fixed bottom-0 right-0 top-0 flex h-full w-full flex-col gap-y-4 border-l border-neutral-200 bg-white/80 p-6 text-black backdrop-blur-xl md:w-[460px] dark:border-neutral-700 dark:bg-black/80 dark:text-white">
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-semibold">Shopping lists</h2>
                  <button aria-label="Close cart" onClick={closeCart}>
                    <CloseCart />
                  </button>
                </div>
                {carts && carts.length && (
                  <div className="flex flex-col gap-4">
                    {carts.map((cart: any) => (
                      <div
                        key={cart.id}
                        className={clsx(
                          'relative flex flex-col items-start gap-y-2 rounded border-2 border-slate-600 px-4 py-2',
                          {
                            ' order-1': cart.current === true,
                            ' order-2': cart.current === false
                          }
                        )}
                      >
                        <div className="grid w-full grid-cols-[2fr_1fr] items-start">
                          <h3 className="text-lg font-semibold">{cart.label}</h3>
                          {cart.current === true ? (
                            <span className="flex items-center justify-center rounded-full bg-slate-500 px-2 py-1 text-sm font-semibold text-white">
                              current
                            </span>
                          ) : (
                            <SetCurrentCartButton cartId={cart.id} />
                          )}
                        </div>
                        <div className="flex w-full items-center justify-between">
                          <a
                            className="btn bg-slate-500 p-2 text-center text-sm leading-none text-white hover:bg-slate-600"
                            href={`/dashboard/cart/${cart.id}`}
                          >
                            <span>View cart</span>
                          </a>
                          <div className="flex">
                            {cart.current === false ? <RemoveCartButton cartId={cart.id} /> : null}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
                <CreateCart />
              </Dialog.Panel>
            </Transition.Child>
          </Dialog>
        </Transition>
      </div>
    </>
  );
}
