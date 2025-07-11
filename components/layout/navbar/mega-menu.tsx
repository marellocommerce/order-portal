'use client';

import clsx from 'clsx';

export default function MegaMenu({ menus }: { menus: any[] }) {
  return (
    <>
      {menus.map((menu, index) => (
        <ul className="hidden md:flex" key={menu.id}>
          {menu.items.map((item: any, index: number) => (
            <li key={item.key} className="group">
              {item.category ? (
                <a
                  href={`/portal/catalog/${item.category}`}
                  className="block px-4 py-6 font-medium uppercase text-white group-hover:bg-gray-700"
                >
                  {item.title}
                </a>
              ) : (
                <span
                  className={clsx(
                    'block px-4 py-6 font-medium uppercase text-white',
                    item.children?.length > 0 ? 'cursor-pointer' : 'cursor-default',
                    item.children?.length > 0 && 'group-hover:bg-gray-700'
                  )}
                >
                  {item.title}
                </span>
              )}

              {item.children?.length > 0 && (
                <div className="absolute left-0 top-full z-40 hidden w-full justify-center bg-white shadow-lg group-hover:flex">
                  <ul className="w-full max-w-screen-2xl px-4">
                    <div className="grid grid-cols-5 gap-4 py-6">
                      {item.children.map((subItem: any, subIndex: number) => (
                        <div key={subItem.key}>
                          {subItem.category ? (
                            <a
                              href={`/portal/catalog/${subItem.category}`}
                              className="flex items-center gap-x-2 py-2 font-semibold text-gray-800 hover:underline"
                            >
                              {subItem.title}
                            </a>
                          ) : (
                            <span className="flex items-center gap-x-2 py-2 font-semibold text-gray-800">
                              {subItem.title}
                            </span>
                          )}

                          {subItem.children?.length > 0 && (
                            <ul className="">
                              {subItem.children.map((subSubItem: any, subSubIndex: number) => (
                                <li key={subSubItem.key}>
                                  {subSubItem.category ? (
                                    <a
                                      href={`/portal/catalog/${subSubItem.category}`}
                                      className="block py-1 text-sm text-gray-600 hover:text-gray-800 hover:underline"
                                    >
                                      {subSubItem.title}
                                    </a>
                                  ) : (
                                    <span className="block py-1 text-sm text-gray-600">
                                      {subSubItem.title}
                                    </span>
                                  )}
                                </li>
                              ))}
                            </ul>
                          )}
                        </div>
                      ))}
                    </div>
                  </ul>
                </div>
              )}
            </li>
          ))}
        </ul>
      ))}
    </>
  );
}
