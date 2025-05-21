'use client';

export default function MegaMenu({ menu }: { menu: any[] }) {
  return (
    <>
      <ul className="hidden md:flex">
        {menu.map((item, index) => (
          <li key={index} className=" group">
            <a
              href={`/portal/catalog/${item.id}`}
              className="block px-4 py-6 font-medium uppercase text-white group-hover:bg-gray-700"
            >
              {item.label}
            </a>

            {item.children && item.children.length > 0 && (
              <div className="absolute left-0 top-full z-40 hidden w-full justify-center bg-white shadow-lg group-hover:flex">
                <ul className="w-full max-w-screen-2xl px-4">
                  <div className="grid grid-cols-5 gap-4 py-6">
                    {item.children.map((subItem: any, subIndex: number) => (
                      <div key={subIndex}>
                        <a
                          href={`/portal/catalog/${subItem.id}`}
                          className="flex items-center gap-x-2 py-2 font-semibold text-gray-800 hover:underline"
                        >
                          {subItem.icon ? (
                            <img
                              src={subItem.icon}
                              alt={subItem.label}
                              className="inline-block rounded-full border border-gray-700"
                              width={24}
                              height={24}
                            />
                          ) : null}
                          {subItem.label}
                        </a>
                        {subItem.children && (
                          <ul className="">
                            {subItem.children.map((subSubItem: any, subSubIndex: number) => (
                              <li key={subSubIndex}>
                                <a
                                  href={`/portal/catalog/${subSubItem.id}`}
                                  className="block py-1 text-sm text-gray-600 hover:text-gray-800 hover:underline"
                                >
                                  {subSubItem.label}
                                </a>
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
    </>
  );
}
