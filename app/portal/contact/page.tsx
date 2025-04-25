import { getTicketCategories } from 'lib/marello';
import ContactForm from './contact-form';
import { TicketCategory } from 'lib/marello/types';

export default async function Contact() {
  const ticketCategories: TicketCategory[] = await getTicketCategories();

  return (
    <div className="mx-auto max-w-screen-2xl px-4 py-8 md:py-16">
      <h1 className="mb-4 border-b border-slate-700 pb-8 text-4xl font-thin uppercase">
        Contact us
      </h1>
      <ContactForm ticketCategories={ticketCategories} />
    </div>
  );
}
