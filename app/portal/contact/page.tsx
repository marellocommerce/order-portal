import { getTicketCategories } from 'lib/marello';
import ContactForm from './contact-form';
import { TicketCategory } from 'lib/marello/types';
import { getSalesChannelDetails } from 'lib/marello';
import { getServerIntl } from 'utils/getServerIntl';

export default async function Contact() {
  const ticketCategories: TicketCategory[] = await getTicketCategories();
  const salesChannelData = await getSalesChannelDetails();
  const localeRaw = salesChannelData?.locale || 'en';
  const locale = localeRaw.split('_')[0];

  const intl = await getServerIntl(locale);
  return (
    <div className="mx-auto max-w-screen-2xl px-4 py-8 md:py-16">
      <h1 className="mb-4 border-b border-slate-700 pb-8 text-4xl uppercase">
        {intl.formatMessage({
          id: 'contact.title',
          defaultMessage: 'Contact us'
        })}
      </h1>
      <ContactForm ticketCategories={ticketCategories} />
    </div>
  );
}
