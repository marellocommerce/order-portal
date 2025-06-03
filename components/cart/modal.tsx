'use client';

import { Dialog, Transition } from '@headlessui/react';
import { Fragment, useState } from 'react';
import CloseCart from './close-cart';
import OpenCart from './open-cart';
import CartList from './cart-list';
import { getCartsForCustomer } from 'lib/marello';
import { useIntl } from 'react-intl';

export default function CartModal({ cart }: { cart: string }) {
  const [isOpen, setIsOpen] = useState(false);
  const openCart = () => setIsOpen(true);
  const closeCart = () => setIsOpen(false);
  const cartData = JSON.parse(cart);

  if (!cartData) {
    return null;
  }

  const { cartLabel, totalQuantity } = cartData;
  const intl = useIntl();
  console.log('CartModal rendered with cart:', cartData);
  return (
    <>
      <div>
        <div className="flex items-center border-l-white lg:w-64 lg:border-l">
          <button className="max-w-64 lg:p-4 lg:py-2" aria-label="Open cart" onClick={openCart}>
            <OpenCart cartLabel={cartLabel} quantity={totalQuantity} />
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
              <Dialog.Panel className="fixed bottom-0 right-0 top-0 flex h-full w-full flex-col gap-y-4 border-l border-neutral-200 bg-white p-6 text-black backdrop-blur-xl md:w-[460px]">
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-semibold leading-6">
                    {intl.formatMessage({
                      id: 'shoppingList.title',
                      defaultMessage: 'Shopping lists'
                    })}
                  </h2>
                  <button aria-label="Close cart" onClick={closeCart}>
                    <CloseCart />
                  </button>
                </div>
                <CartList closeCart={closeCart} />
              </Dialog.Panel>
            </Transition.Child>
          </Dialog>
        </Transition>
      </div>
    </>
  );
}
