import { getLocale, getCollectionDetails } from 'lib/marello';
import { getServerIntl } from 'utils/getServerIntl';
import ClientComponent from 'components/customer/collections/client-component';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ChevronLeftIcon } from 'lucide-react';

export async function generateMetadata(props: {
  params: Promise<{ handle: string }>;
}): Promise<Metadata> {
  const params = await props.params;
  return {
    title: params.handle || ''
  };
}
export default async function Collections(props: { params: Promise<{ handle: string }> }) {
  const params = await props.params;
  const locale = await getLocale();
  const intl = await getServerIntl(locale);
  const collectionDetails = await getCollectionDetails(params.handle);

  if (!collectionDetails)
    return (
      <div className="text-center">
        <h1 className="text-2xl font-bold">
          {intl.formatMessage({
            id: 'collection.notFound',
            defaultMessage: 'Collection not found'
          })}
        </h1>
      </div>
    );

  const { name, description } = collectionDetails;

  return (
    <div>
      <div className="relative">
        <Link
          href="/portal/customer/collections"
          className="absolute bottom-full mb-2 ml-2 font-medium hover:underline md:mb-5"
        >
          <ChevronLeftIcon className="-ml-4 -mt-1 mr-2 inline-block h-4 w-4" />
          {intl.formatMessage({
            id: 'customer.collection.back',
            defaultMessage: 'Back to collection overview'
          })}
        </Link>
      </div>
      <div className="border-b border-slate-700 pb-4 md:px-4 md:pb-8">
        <h1 className="mb-6 text-2xl uppercase md:text-3xl">{name}</h1>
        <div className="grid w-3/4 grid-cols-[1fr_2fr]">
          <h2 className="mb-2 font-medium">
            {intl.formatMessage({
              id: 'customer.collection.description.label',
              defaultMessage: 'Description'
            })}
          </h2>
          <p>{description}</p>
        </div>
      </div>
    </div>
  );
}
