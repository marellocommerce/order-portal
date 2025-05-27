import { getSalesChannelDetails } from 'lib/marello';
import { getServerIntl } from 'utils/getServerIntl';

export default async function OrderedProducts() {
  const salesChannelData = await getSalesChannelDetails();
  const localeRaw = salesChannelData?.locale || 'en';
  const locale = localeRaw.split('_')[0];

  const intl = await getServerIntl(locale);

  return (
    <>
      <h1 className="mb-8 border-b border-slate-700 pb-4 text-2xl uppercase md:text-3xl">
        {intl.formatMessage({
          id: 'customer.orderedProducts.title',
          defaultMessage: 'Ordered Products'
        })}
      </h1>
    </>
  );
}
