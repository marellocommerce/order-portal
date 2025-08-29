'use client';

import { Dialog, Transition } from '@headlessui/react';
import Link from 'next/link';
import { usePathname, useSearchParams } from 'next/navigation';
import { Fragment, Suspense, useEffect, useState } from 'react';

import { MenuIcon, XIcon, ChevronRightIcon, ChevronLeftIcon } from 'lucide-react';
// import { Menu } from 'lib/marello/types';
import Search, { SearchSkeleton } from './search';
import { Menu, MenuItem } from 'lib/marello/types';
import { useIntl } from 'react-intl';

export default function MobileMenu({ menu }: { menu: Menu }) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [isOpen, setIsOpen] = useState(false);
  const openMobileMenu = () => setIsOpen(true);
  const closeMobileMenu = () => setIsOpen(false);
  const [menuStack, setMenuStack] = useState<MenuItem[][]>([menu.items]);
  const intl = useIntl();

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 768) {
        setIsOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [isOpen]);

  useEffect(() => {
    setIsOpen(false);
  }, [pathname, searchParams]);

  const goToChildren = (children: MenuItem[]) => {
    setMenuStack((prev) => [...prev, children]);
  };

  const goBack = () => {
    if (menuStack.length > 1) {
      setMenuStack((prev) => prev.slice(0, -1));
    }
  };

  const parentMenu = menuStack[menuStack.length - 2];
  const currentMenu = menuStack[menuStack.length - 1] ?? [];
  const parentMenuCategory = parentMenu?.find((menu) => menu.key === currentMenu[0]?.parent)
    ?.category?.id;

  return (
    <>
      <button
        onClick={openMobileMenu}
        aria-label="Open mobile menu"
        className="flex h-10 w-10 items-center justify-center rounded-md text-black transition-colors md:hidden"
      >
        <MenuIcon className="h-6 text-white" />
      </button>
      <Transition show={isOpen}>
        <Dialog onClose={closeMobileMenu} className="relative z-50">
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
            enterFrom="translate-x-[-100%]"
            enterTo="translate-x-0"
            leave="transition-all ease-in-out duration-200"
            leaveFrom="translate-x-0"
            leaveTo="translate-x-[-100%]"
          >
            <Dialog.Panel className="fixed bottom-0 left-0 right-0 top-0 flex h-full w-full flex-col bg-white pb-6">
              <div className="h-full p-4">
                <div className="flex">
                  {menuStack.length > 1 && (
                    <button
                      onClick={goBack}
                      className="flex items-center gap-x-2 text-left text-black hover:text-neutral-500"
                    >
                      <ChevronLeftIcon className="h-6 w-6" />
                      {intl.formatMessage({
                        id: 'mobileMenu.back',
                        defaultMessage: 'Back'
                      })}
                    </button>
                  )}
                  <button
                    className="ml-auto flex h-10 w-10 items-center justify-center text-black transition-colors"
                    onClick={closeMobileMenu}
                    aria-label="Close mobile menu"
                  >
                    <XIcon className="h-6" />
                  </button>
                </div>

                <ul className="flex h-full w-full flex-col overflow-y-auto">
                  {parentMenuCategory && (
                    <li className="my-2">
                      <Link
                        href={`/portal/catalog/${parentMenuCategory}`}
                        className="font-medium text-blue-500 hover:text-blue-600"
                        onClick={closeMobileMenu}
                      >
                        {intl.formatMessage(
                          {
                            id: 'mobileMenu.parentCategoryLink',
                            defaultMessage: 'All {categoryName}'
                          },
                          {
                            categoryName:
                              parentMenu?.find((item) => item.category?.id === parentMenuCategory)
                                ?.title || ''
                          }
                        )}
                      </Link>
                    </li>
                  )}
                  {currentMenu && currentMenu.length > 0
                    ? currentMenu.map((item) => (
                        <li
                          key={`${item.key}-${item.id}`}
                          className="flex items-center justify-between text-lg text-black transition-colors hover:text-neutral-500"
                        >
                          {item.children && item.children.length > 0 ? (
                            <button
                              className="flex w-full items-center justify-between text-black transition-colors"
                              onClick={() => goToChildren(item.children!)}
                            >
                              {item.title}
                              <ChevronRightIcon className="h-10 w-10 p-2" />
                            </button>
                          ) : item.category?.id ? (
                            <Link
                              className="w-full py-1.5"
                              href={`/portal/catalog/${item.category?.id}`}
                              onClick={closeMobileMenu}
                            >
                              {item.title}
                            </Link>
                          ) : (
                            <span className="w-full cursor-pointer py-1.5">{item.title}</span>
                          )}
                        </li>
                      ))
                    : null}
                </ul>
              </div>
            </Dialog.Panel>
          </Transition.Child>
        </Dialog>
      </Transition>
    </>
  );
}
