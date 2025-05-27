'use client';

import { useState, useRef } from 'react';
import { SearchIcon, CircleXIcon } from 'lucide-react';
import { createUrl } from 'lib/utils';
import { useRouter, useSearchParams } from 'next/navigation';
import clsx from 'clsx';
import { useIntl } from 'react-intl';

export default function Search() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [searchOpen, setSearchOpen] = useState(false);
  const searchRef = useRef<HTMLInputElement>(null);
  const intl = useIntl();

  const toggleSearch = () => {
    setSearchOpen(!searchOpen);
  };

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const val = e.target as HTMLFormElement;
    const search = val.search as HTMLInputElement;
    const newParams = new URLSearchParams(searchParams.toString());

    if (search.value) {
      newParams.set('q', search.value);
      if (searchParams.get('q') !== search.value) {
        newParams.set('page', '1');
      }
    } else {
      newParams.delete('q');
    }

    router.push(createUrl('/portal/search', newParams));
  }

  function clearSearchInput() {
    if (searchRef.current) {
      searchRef.current.value = '';
    }
  }

  return (
    <>
      <form
        onSubmit={onSubmit}
        className={clsx(
          'relative order-3 ml-auto w-full md:order-none md:max-w-[320px] lg:w-80 xl:w-full',
          searchOpen ? 'block' : 'hidden'
        )}
      >
        <input
          key={searchParams?.get('q')}
          type="text"
          name="search"
          ref={searchRef}
          placeholder={intl.formatMessage({
            id: 'search.placeholder',
            defaultMessage: 'Search for products...'
          })}
          minLength={3}
          defaultValue={searchParams?.get('q') || ''}
          className="w-full rounded-lg border bg-white px-4 py-2 text-sm text-black placeholder:text-neutral-500"
        />
        <button type="button" onClick={clearSearchInput}>
          <div className="absolute right-0 top-0 mr-3 flex h-full items-center">
            <CircleXIcon className="h-4" />
          </div>
        </button>
      </form>
      <button
        className={clsx('', {
          'ml-auto': !searchOpen,
          'ml-auto md:ml-0': searchOpen
        })}
        type="button"
        onClick={toggleSearch}
      >
        <SearchIcon className="h-6 text-white" />
      </button>
    </>
  );
}

export function SearchSkeleton() {
  const intl = useIntl();
  return (
    <form className="w-max-[550px] relative w-full lg:w-80 xl:w-full">
      <input
        placeholder={intl.formatMessage({
          id: 'search.placeholder',
          defaultMessage: 'Search for products...'
        })}
        className="w-full rounded-lg border bg-white px-4 py-2 text-sm text-black placeholder:text-neutral-500 "
      />
      <div className="absolute right-0 top-0 mr-3 flex h-full items-center">
        <SearchIcon className="h-4" />
      </div>
    </form>
  );
}
