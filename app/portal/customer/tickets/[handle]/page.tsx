import { notFound } from 'next/navigation';
import { getTicketDetails, getLocale } from 'lib/marello';
import Link from 'next/link';
import { ChevronLeftIcon } from 'lucide-react';
import { getServerIntl } from 'utils/getServerIntl';
import type { Metadata } from 'next';

export async function generateMetadata(props: {
  params: Promise<{ handle: string }>;
}): Promise<Metadata> {
  const params = await props.params;
  const ticketDetails = await getTicketDetails(params.handle);

  if (!ticketDetails) return notFound();

  const locale = await getLocale();
  const intl = await getServerIntl(locale);

  return {
    title: intl.formatMessage(
      { id: 'customer.ticket.metaTitle', defaultMessage: 'Ticket #{ticketId}' },
      {
        ticketId: ticketDetails.id
      }
    )
  };
}

export default async function TicketDetails(props: { params: Promise<{ handle: string }> }) {
  const params = await props.params;
  const ticketDetails = await getTicketDetails(params.handle);

  if (!ticketDetails) return notFound();
  const locale = await getLocale();

  const intl = await getServerIntl(locale);

  const { id, subject, description, createdAt, updatedAt, status, priority, category } =
    ticketDetails;

  return (
    <>
      <div className="mx-auto max-w-screen-2xl">
        <div className="relative">
          <Link
            href="/portal/customer/tickets"
            className="absolute bottom-full mb-2 ml-2 font-medium hover:underline md:mb-5"
          >
            <ChevronLeftIcon className="-ml-4 -mt-1 mr-2 inline-block h-4 w-4" />
            {intl.formatMessage({
              id: 'customer.ticket.back',
              defaultMessage: 'Back to ticket overview'
            })}
          </Link>
        </div>
        <div className="grid gap-x-4 pb-4 md:px-4 md:pb-8 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl uppercase md:text-3xl">
              {intl.formatMessage({
                id: 'customer.ticket.title',
                defaultMessage: 'Ticket Details'
              })}
            </h2>
            <div className="mt-4 grid grid-cols-2 gap-x-4 gap-y-1 md:gap-y-2">
              <div className="font-medium">
                {intl.formatMessage({
                  id: 'customer.ticket.id.label',
                  defaultMessage: 'ID'
                })}
              </div>
              <div>{id}</div>
              <div className="font-medium">
                {intl.formatMessage({
                  id: 'customer.ticket.subject.label',
                  defaultMessage: 'Subject'
                })}
              </div>
              <div>{subject}</div>
              <div className="font-medium">
                {intl.formatMessage({
                  id: 'customer.ticket.description.label',
                  defaultMessage: 'Description'
                })}
              </div>
              <div>{description}</div>
              <div className="font-medium">
                {intl.formatMessage({
                  id: 'customer.ticket.category.label',
                  defaultMessage: 'Category'
                })}
              </div>
              <div>{category}</div>
              <div className="font-medium">
                {intl.formatMessage({
                  id: 'customer.ticket.priority.label',
                  defaultMessage: 'Priority'
                })}
              </div>
              <div>{priority}</div>
              <div className="font-medium">
                {intl.formatMessage({
                  id: 'customer.ticket.status.label',
                  defaultMessage: 'Status'
                })}
              </div>
              <div>{status}</div>
              <div className="font-medium">
                {intl.formatMessage({
                  id: 'customer.ticket.createdAt.label',
                  defaultMessage: 'Created At'
                })}
              </div>
              <div>
                {new Date(createdAt).toLocaleDateString('en-US', {
                  month: 'short',
                  day: 'numeric',
                  year: 'numeric'
                })}
              </div>
              <div className="font-medium">
                {intl.formatMessage({
                  id: 'customer.ticket.updatedAt.label',
                  defaultMessage: 'Updated At'
                })}
              </div>
              <div>
                {new Date(updatedAt).toLocaleDateString('en-US', {
                  month: 'short',
                  day: 'numeric',
                  year: 'numeric'
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
