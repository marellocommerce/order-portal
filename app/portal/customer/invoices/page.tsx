import { getInvoices } from 'lib/marello';
import Price from 'components/price';
import Invoices from './invoices';

export default async function InvoicesPage() {
  const invoices = await getInvoices();

  if (!invoices) {
    return (
      <div className="text-center">
        <p>No invoices found.</p>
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
        Invoices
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
