'use client';

import { Dialog, Transition } from '@headlessui/react';
import { Fragment, useState } from 'react';
import CloseMenu from './close-menu';
import OpenMenu from './open-menu';
import Menu from 'components/customer/menu.json';
import LogoutButton from 'components/layout/navbar/customer/logout-button';

export default function CustomerModal({ customer }: { customer: any }) {
  const [isOpen, setIsOpen] = useState(false);
  const openCustomerMenu = () => setIsOpen(true);
  const closeCustomerMenu = () => setIsOpen(false);

  return (
    <>
      <div>
        <div className="flex items-center border-l-slate-800 lg:w-64 lg:border-l">
          <button className="max-w-64" aria-label="Open cart" onClick={openCustomerMenu}>
            <OpenMenu customer={customer} />
          </button>
        </div>
        <Transition show={isOpen}>
          <Dialog onClose={closeCustomerMenu} className="relative z-50">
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
                  <h2 className="text-lg font-semibold leading-6">My account</h2>
                  <button aria-label="Close cart" onClick={closeCustomerMenu}>
                    <CloseMenu />
                  </button>
                </div>
                <ul className="flex h-full flex-col">
                  {Menu.map((item) => (
                    <li key={item.href} className="flex">
                      <a
                        className={`flex h-10 w-full items-center rounded text-lg font-light`}
                        href={item.href}
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                  <li className="mt-4">
                    <LogoutButton />
                  </li>
                </ul>
              </Dialog.Panel>
            </Transition.Child>
          </Dialog>
        </Transition>
      </div>
    </>
  );
}
