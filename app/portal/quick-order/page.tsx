import UploadFileForm from './upload-file-form';
import QuickOrderForm from './quick-order-form';
import type { Metadata } from 'next';
import { getLocale } from 'lib/marello';
import { getServerIntl } from 'utils/getServerIntl';

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const intl = await getServerIntl(locale);

  return {
    title: intl.formatMessage({ id: 'quickOrder.title', defaultMessage: 'Quick Order' })
  };
}

export default async function QuickOrder() {
  const locale = await getLocale();
  const intl = await getServerIntl(locale);

  return (
    <div className="mx-auto max-w-screen-2xl px-4 py-8 md:py-16">
      <h1 className="mb-4 border-b border-slate-700 pb-8 text-4xl uppercase">
        {intl.formatMessage({ id: 'quickOrder.title', defaultMessage: 'Quick Order' })}
      </h1>
      <div className="grid gap-y-4 md:py-8 lg:grid-cols-2">
        <QuickOrderForm />
        <UploadFileForm />
      </div>
    </div>
  );
}
