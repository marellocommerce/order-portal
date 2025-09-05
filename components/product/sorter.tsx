'use client';

import { useSearchParams, usePathname } from 'next/navigation';
import { createQueryString, createUrl } from 'lib/utils';
import { SortAscIcon, SortDescIcon } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useIntl } from 'react-intl';

export function Sorter() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const sort_by = searchParams.get('sort_by') || 'createdAt';
  const sort_order = searchParams.get('sort_order') || 'desc';
  const intl = useIntl();

  return (
    <div className="flex w-full items-center gap-x-2">
      <label className="flex shrink-0" htmlFor="sort_by">
        {intl.formatMessage({ id: 'sorters.sortBy.label' })}:
      </label>
      <select
        onChange={(e) => {
          const [sortBy = 'createdAt', sortOrder = 'desc'] = e.target.value.split('_');
          const newSearchParams = createQueryString(searchParams, 'sort_by', sortBy);
          const finalUrl = createUrl(
            pathname,
            createQueryString(newSearchParams, 'sort_order', sortOrder)
          );
          router.push(finalUrl);
        }}
        className="h-8 md:h-10"
        defaultValue={`${sort_by}_${sort_order}`}
        name="sort_by"
        id="sort_by"
      >
        <option value="createdAt_asc">
          {intl.formatMessage({ id: 'sorters.createdAt.label' })} -{' '}
          {intl.formatMessage({ id: 'sorters.createdAt.asc' })}
        </option>
        <option value="createdAt_desc">
          {intl.formatMessage({ id: 'sorters.createdAt.label' })} -{' '}
          {intl.formatMessage({ id: 'sorters.createdAt.desc' })}
        </option>
        <option value="id_asc">
          {intl.formatMessage({ id: 'sorters.id.label' })} -{' '}
          {intl.formatMessage({ id: 'sorters.id.asc' })}
        </option>
        <option value="id_desc">
          {intl.formatMessage({ id: 'sorters.id.label' })} -{' '}
          {intl.formatMessage({ id: 'sorters.id.desc' })}
        </option>
      </select>
    </div>
  );
}
