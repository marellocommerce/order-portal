import { getCustomerTickets, getLocale } from 'lib/marello';
import Price from 'components/price';
import Tickets from './tickets';
import { getServerIntl } from 'utils/getServerIntl';
import type { Metadata } from 'next';

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const intl = await getServerIntl(locale);

  return {
    title: intl.formatMessage({ id: 'customer.menu.tickets.label', defaultMessage: 'Tickets' })
  };
}

export default async function TicketsPage() {
  const tickets = await getCustomerTickets();
  const locale = await getLocale();
  const intl = await getServerIntl(locale);

  if (!tickets) {
    return (
      <div className="text-center">
        <p>
          {intl.formatMessage({
            id: 'customer.tickets.notFound',
            defaultMessage: 'No tickets found.'
          })}
        </p>
      </div>
    );
  }

  const completedTickets = tickets.filter((ticket: any) => !ticket.open);
  const openTickets = tickets.filter((ticket: any) => ticket.open);

  return (
    <>
      <h1 className="mb-4 border-b border-slate-700 pb-4 text-2xl uppercase md:mb-8 md:text-3xl">
        {intl.formatMessage({ id: 'customer.tickets.title', defaultMessage: 'Tickets' })}
      </h1>

      {openTickets && openTickets.length > 0 ? (
        <Tickets tickets={openTickets} completed={false} />
      ) : null}

      {completedTickets && completedTickets.length > 0 ? (
        <Tickets
          tickets={completedTickets}
          completed={true}
          hasOpenTickets={openTickets && openTickets.length > 0}
        />
      ) : null}
    </>
  );
}
