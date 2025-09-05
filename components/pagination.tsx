'use client';

import Link from 'next/link';
import { useMemo } from 'react';
import { createQueryString, createUrl } from 'lib/utils';
import { usePathname, useSearchParams } from 'next/navigation';
interface PaginationProps {
  currentPage: number;
  totalPages: number;
  basePath: string; // e.g., "/blog" or "/products"
}

export default function Pagination({ currentPage, totalPages, basePath }: PaginationProps) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const pageNumbers = useMemo(() => {
    const delta = 2;
    const range: number[] = [];
    const rangeWithDots: (number | string)[] = [];
    let lastPage: number | undefined;

    for (let i = 1; i <= totalPages; i++) {
      if (i === 1 || i === totalPages || (i >= currentPage - delta && i <= currentPage + delta)) {
        range.push(i);
      }
    }

    for (let i of range) {
      if (lastPage !== undefined) {
        if (i - lastPage === 2) {
          rangeWithDots.push(lastPage + 1);
        } else if (i - lastPage > 2) {
          rangeWithDots.push('...');
        }
      }
      rangeWithDots.push(i);
      lastPage = i;
    }

    return rangeWithDots;
  }, [currentPage, totalPages]);

  return (
    <nav aria-label="Pagination" className="flex items-center justify-center space-x-1">
      <PaginationLink
        disabled={currentPage === 1}
        href={createUrl(
          pathname,
          createQueryString(searchParams, 'page', (currentPage - 1).toString())
        )}
        label="Prev"
      />

      {pageNumbers.map((page, i) =>
        typeof page === 'number' ? (
          <PaginationLink
            key={i}
            href={createUrl(pathname, createQueryString(searchParams, 'page', page.toString()))}
            label={page.toString()}
            active={page === currentPage}
          />
        ) : (
          <span key={i} className="px-3 py-2 text-gray-500">
            …
          </span>
        )
      )}

      <PaginationLink
        disabled={currentPage === totalPages}
        href={createUrl(
          basePath,
          createQueryString(searchParams, 'page', (currentPage + 1).toString())
        )}
        label="Next"
      />
    </nav>
  );
}

interface PaginationLinkProps {
  href: string;
  label: string;
  active?: boolean;
  disabled?: boolean;
}

function PaginationLink({ href, label, active, disabled }: PaginationLinkProps) {
  const baseStyle = 'px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200';
  const activeStyle = 'bg-blue-600 text-white';
  const inactiveStyle = 'bg-white text-gray-700 hover:bg-gray-100';
  const disabledStyle = 'text-gray-400 cursor-not-allowed';

  if (disabled) {
    return (
      <span className={`${baseStyle} ${disabledStyle}`} aria-disabled="true">
        {label}
      </span>
    );
  }

  return (
    <Link href={href} aria-current={active ? 'page' : undefined}>
      <span className={`${baseStyle} ${active ? activeStyle : inactiveStyle}`}>{label}</span>
    </Link>
  );
}
