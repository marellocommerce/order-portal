'use client';

import { useIntl } from 'react-intl';

export function ProductSpecifications({ attributes }: { attributes: any[] }) {
  const intl = useIntl();

  return (
    <div id="specifications" className="scroll-mt-24 lg:col-span-6">
      <h2 className="mb-4 text-3xl uppercase">
        {intl.formatMessage({
          id: 'product.specifications.title',
          defaultMessage: 'Specifications'
        })}
      </h2>
      {attributes && attributes.length > 0 ? (
        <ul className="flex flex-col gap-y-2 rounded-lg bg-slate-100 p-4">
          {attributes.map((attribute, index) => (
            <li
              key={index}
              className="flex justify-between leading-8 md:grid md:grid-cols-[1fr_4fr]"
            >
              <span className="font-medium">{attribute.name}</span>
              {typeof attribute?.value === 'string' ? (
                <span>{attribute?.value}</span>
              ) : attribute?.value?.length ? (
                <div className="flex flex-col gap-y-2">
                  {attribute.value.map((value: any, idx: number) => (
                    <span key={idx} className="">
                      {value}
                    </span>
                  ))}
                </div>
              ) : null}
            </li>
          ))}
        </ul>
      ) : (
        <p className="">
          {intl.formatMessage({
            id: 'product.specifications.empty',
            defaultMessage: 'No specifications available.'
          })}
        </p>
      )}
    </div>
  );
}
