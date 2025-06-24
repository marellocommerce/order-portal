import { getLocale, getCollections } from 'lib/marello';
import { getServerIntl } from 'utils/getServerIntl';
import ClientComponent from 'components/customer/collections/client-component';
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
  const collections = await getCollections();

  return <ClientComponent initialCollections={collections} />;
}
