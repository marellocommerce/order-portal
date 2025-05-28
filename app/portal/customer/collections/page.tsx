import { getLocale } from 'lib/marello';
import { getServerIntl } from 'utils/getServerIntl';
import type { Metadata } from 'next';

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const intl = await getServerIntl(locale);

  return {
    title: intl.formatMessage({
      id: 'customer.menu.collections.label',
      defaultMessage: 'Collections'
    })
  };
}

export default async function Collections() {
  const locale = await getLocale();
  const intl = await getServerIntl(locale);
  return (
    <>
      <h1 className="mb-8 border-b border-slate-700 pb-4 text-2xl uppercase md:text-3xl">
        {intl.formatMessage({
          id: 'customer.collections.title',
          defaultMessage: 'Collections'
        })}
      </h1>
    </>
  );
}
