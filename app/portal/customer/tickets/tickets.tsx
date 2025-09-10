'use client';

import clsx from 'clsx';
import Link from 'next/link';
import { ChevronRightIcon } from 'lucide-react';
import { useIntl } from 'react-intl';

export default function Tickets({
  tickets,
  completed,
  hasOpenTickets
}: {
  tickets: any[];
  completed?: boolean;
  hasOpenTickets?: boolean;
}) {
  const intl = useIntl();
  return (
    <div
      className={clsx('md:px-4', {
        'mt-4 border-t border-slate-700 pt-4 md:mt-8 md:pt-8': completed && hasOpenTickets
      })}
    >
      <h2 className="mb-4 text-2xl uppercase">
        {completed
          ? intl.formatMessage({ id: 'customer.tickets.completed', defaultMessage: 'Completed' })
          : intl.formatMessage({ id: 'customer.tickets.open', defaultMessage: 'Open' })}
      </h2>
      <div className="flex w-full flex-col gap-y-4 md:gap-y-2">
        <div className="hidden grid-cols-[56px_1fr_1fr_0.75fr_0.75fr_0.75fr_0.75fr_128px] gap-x-6 font-medium md:grid">
          <div>
            {intl.formatMessage({
              id: 'customer.tickets.items.id',
              defaultMessage: 'ID'
            })}
          </div>
          <div>
            {intl.formatMessage({
              id: 'customer.tickets.items.subject',
              defaultMessage: 'Subject'
            })}
          </div>
          <div>
            {intl.formatMessage({
              id: 'customer.tickets.items.category',
              defaultMessage: 'Category'
            })}
          </div>
          <div>
            {intl.formatMessage({
              id: 'customer.tickets.items.priority',
              defaultMessage: 'Priority'
            })}
          </div>
          <div>
            {intl.formatMessage({
              id: 'customer.tickets.items.status',
              defaultMessage: 'Status'
            })}
          </div>
          <div>
            {intl.formatMessage({
              id: 'customer.tickets.items.createdAt',
              defaultMessage: 'Created At'
            })}
          </div>
          <div>
            {intl.formatMessage({
              id: 'customer.tickets.items.updatedAt',
              defaultMessage: 'Updated At'
            })}
          </div>
          <div className="sr-only">
            {intl.formatMessage({ id: 'customer.tickets.items.view', defaultMessage: 'View' })}
          </div>
        </div>
        {tickets.map((ticket: any) => {
          const createdAt = new Date(ticket.createdAt);
          const updatedAt = new Date(ticket.updatedAt);

          return (
            <div
              key={ticket.id}
              className="relative grid items-center gap-x-6 gap-y-1 pr-8 md:grid-cols-[56px_1fr_1fr_0.75fr_0.75fr_0.75fr_0.75fr_128px] md:pr-0"
            >
              <div className="flex justify-between gap-x-6">
                <span className="font-medium md:hidden">
                  {intl.formatMessage({
                    id: 'customer.tickets.items.id',
                    defaultMessage: 'ID'
                  })}
                </span>
                {ticket?.id}
              </div>
              <div className="flex justify-between gap-x-6">
                <span className="font-medium md:hidden">
                  {intl.formatMessage({
                    id: 'customer.tickets.items.subject',
                    defaultMessage: 'Subject'
                  })}
                </span>
                {ticket?.subject}
              </div>
              <div className="flex justify-between gap-x-6">
                <span className="font-medium md:hidden">
                  {intl.formatMessage({
                    id: 'customer.tickets.items.category',
                    defaultMessage: 'Category'
                  })}
                </span>
                {ticket?.category}
              </div>
              <div className="flex justify-between gap-x-6">
                <span className="font-medium md:hidden">
                  {intl.formatMessage({
                    id: 'customer.tickets.items.priority',
                    defaultMessage: 'Priority'
                  })}
                </span>
                {ticket?.priority}
              </div>
              <div className="flex justify-between gap-x-6">
                <span className="font-medium md:hidden">
                  {intl.formatMessage({
                    id: 'customer.tickets.items.status',
                    defaultMessage: 'Status'
                  })}
                </span>
                {ticket?.status}
              </div>
              <div className="flex justify-between gap-x-6">
                <span className="font-medium md:hidden">
                  {intl.formatMessage({
                    id: 'customer.tickets.items.createdAt',
                    defaultMessage: 'Created At'
                  })}
                </span>
                {createdAt.toLocaleDateString('en-US', {
                  month: 'short',
                  day: 'numeric',
                  year: 'numeric'
                })}
              </div>
              <div className="flex justify-between gap-x-6">
                <span className="font-medium md:hidden">
                  {intl.formatMessage({
                    id: 'customer.tickets.items.updatedAt',
                    defaultMessage: 'Updated At'
                  })}
                </span>
                <span>
                  {updatedAt.toLocaleDateString('en-US', {
                    month: 'short',
                    day: 'numeric',
                    year: 'numeric'
                  })}
                </span>
              </div>
              <Link
                className="md:btn md:btn-secondary absolute right-0 top-0 md:static md:w-full"
                href={`/portal/customer/tickets/${ticket.id}`}
              >
                <ChevronRightIcon className="h-6 w-6 md:hidden" />
                <span className="hidden md:block">
                  {intl.formatMessage({
                    id: 'customer.tickets.items.view',
                    defaultMessage: 'View'
                  })}
                </span>
              </Link>
            </div>
          );
        })}
      </div>
    </div>
  );
}
