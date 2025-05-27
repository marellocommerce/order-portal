import { getInvoices, getSalesChannelDetails } from 'lib/marello';
import Price from 'components/price';
import Invoices from './invoices';
import { getServerIntl } from 'utils/getServerIntl';

export default async function InvoicesPage() {
  const invoices = await getInvoices();
  const salesChannelData = await getSalesChannelDetails();
  const localeRaw = salesChannelData?.locale || 'en';
  const locale = localeRaw.split('_')[0];
  const intl = await getServerIntl(locale);

  if (!invoices) {
    return (
      <div className="text-center">
        <p>
          {intl.formatMessage({
            id: 'customer.invoices.notFound',
            defaultMessage: 'No invoices found.'
          })}
        </p>
      </div>
    );
  }

  const completedInvoices = invoices.filter(
    (invoice: any) => Number(invoice.attributes.totalDue) === 0
  );
  const openInvoices = invoices.filter((invoice: any) => Number(invoice.attributes.totalDue) > 0);

  return (
    <>
      <h1 className="mb-4 border-b border-slate-700 pb-4 text-2xl uppercase md:mb-8 md:text-3xl">
        {intl.formatMessage({ id: 'customer.invoices.title', defaultMessage: 'Invoices' })}
      </h1>

      {openInvoices && openInvoices.length > 0 ? (
        <Invoices invoices={openInvoices} completed={false} />
      ) : null}

      {completedInvoices && completedInvoices.length > 0 ? (
        <Invoices
          invoices={completedInvoices}
          completed={true}
          hasOpenInvoices={openInvoices && openInvoices.length > 0}
        />
      ) : null}
    </>
  );
}
