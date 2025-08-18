'use client';

import { useIntl } from 'react-intl';

export function ProductNavigation({
  hasRelated,
  hasUpsell,
  hasVariants
}: {
  hasRelated: boolean;
  hasUpsell: boolean;
  hasVariants: boolean;
}) {
  const intl = useIntl();
  return (
    <nav className="col-span-full hidden items-center justify-between gap-x-4 border-y border-slate-500 bg-white px-4 py-4 md:flex md:gap-x-8 lg:py-8">
      <ul className="flex items-center gap-x-6">
        {hasVariants && (
          <li>
            <a href="#variants" className="font-medium uppercase text-slate-700 hover:underline">
              {intl.formatMessage({
                id: 'product.variants.title',
                defaultMessage: 'Variants'
              })}
            </a>
          </li>
        )}
        {hasRelated && (
          <li>
            <a href="#related" className="font-medium uppercase text-slate-700 hover:underline">
              {intl.formatMessage({
                id: 'product.related.title',
                defaultMessage: 'Related Products'
              })}
            </a>
          </li>
        )}
        {hasUpsell && (
          <li>
            <a href="#upsell" className="font-medium uppercase text-slate-700 hover:underline">
              {intl.formatMessage({
                id: 'product.upsell.title',
                defaultMessage: 'Upsell Products'
              })}
            </a>
          </li>
        )}
        <li>
          <a
            href="#specifications"
            className="font-medium uppercase text-slate-700 hover:underline"
          >
            {intl.formatMessage({
              id: 'product.specifications_assets.title',
              defaultMessage: 'Specifications & Assets'
            })}
          </a>
        </li>
      </ul>
    </nav>
  );
}
