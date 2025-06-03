import { getTicketCategories, getCustomerData } from 'lib/marello';
import ContactForm from './contact-form';
import { TicketCategory } from 'lib/marello/types';
import { getLocale } from 'lib/marello';
import { getServerIntl } from 'utils/getServerIntl';
import type { Metadata } from 'next';

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const intl = await getServerIntl(locale);

  return {
    title: intl.formatMessage({ id: 'contact.metaTitle', defaultMessage: 'Contact' })
  };
}

export default async function Contact() {
  const ticketCategories: TicketCategory[] = await getTicketCategories();
  const customerDataJSON = await getCustomerData();
  const customerData = customerDataJSON ? JSON.parse(customerDataJSON) : null;
  const locale = await getLocale();

  const intl = await getServerIntl(locale);
  return (
    <div className="mx-auto max-w-screen-2xl px-4 py-8 md:py-16">
      <h1 className="mb-4 border-b border-slate-700 pb-8 text-4xl uppercase">
        {intl.formatMessage({
          id: 'contact.title',
          defaultMessage: 'Contact us'
        })}
      </h1>
      <ContactForm ticketCategories={ticketCategories} customerData={customerData} />
    </div>
  );
}
