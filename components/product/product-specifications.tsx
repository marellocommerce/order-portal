'use client';

import { useIntl } from 'react-intl';

export function ProductSpecifications() {
  const intl = useIntl();
  return (
    <div id="specifications" className="scroll-mt-24 lg:col-span-6">
      <h2 className="mb-4 text-3xl uppercase">
        {intl.formatMessage({
          id: 'product.specifications.title',
          defaultMessage: 'Specifications'
        })}
      </h2>
      <ul className="flex flex-col gap-y-2 rounded-lg bg-slate-100 p-4">
        <li className="flex justify-between leading-8 md:grid md:grid-cols-[1fr_4fr]">
          <span className="font-medium">Certification</span>
          <span className="">EN 397</span>
        </li>
        <li className="flex justify-between leading-8 md:grid md:grid-cols-[1fr_4fr]">
          <span className="font-medium">Certification</span>
          <span className="">ANSI Z89.1 Type 1 Class E</span>
        </li>
        <li className="flex justify-between leading-8 md:grid md:grid-cols-[1fr_4fr]">
          <span className="font-medium">Certification</span>
          <span className="">EN 50365 Type B, Class 1</span>
        </li>
        <li className="flex justify-between leading-8 md:grid md:grid-cols-[1fr_4fr]">
          <span className="font-medium">Head size</span>
          <span className="">53 - 63</span>
        </li>
      </ul>
    </div>
  );
}
