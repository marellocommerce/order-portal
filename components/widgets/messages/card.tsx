'use client';

import clsx from 'clsx';
import { useIntl } from 'react-intl';
import Prose from 'components/prose';
import { MessageCircleIcon, MessageCircleWarningIcon } from 'lucide-react';

const Card = ({ items }: { items: any[] }) => {
  const intl = useIntl();

  return (
    <div className={clsx('card flex w-full')}>
      <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-2xl uppercase">
          {intl.formatMessage({
            id: 'widgets.messages.title',
            defaultMessage: 'Messages'
          })}
        </h2>
      </div>
      {items && items.length > 0 ? (
        <div className="flex flex-col gap-y-4">
          {items.map((item, index) => {
            const { id, title, type, createdAt, text } = item;

            return (
              <div className="grid grid-cols-[24px_1fr] gap-x-2" key={id}>
                {type === 'info' ? (
                  <MessageCircleIcon className="h-6 w-6 p-0.5" />
                ) : (
                  <MessageCircleWarningIcon className="h-6 w-6 p-0.5 text-red-500" />
                )}
                <div className="flex flex-col gap-y-1">
                  <div className="font-medium">{<Prose className="" html={title as string} />}</div>
                  {createdAt && (
                    <span className="text-sm">
                      {new Date(createdAt).toLocaleString('en-US', {
                        month: 'short',
                        day: 'numeric',
                        year: 'numeric',
                        hour: 'numeric',
                        minute: '2-digit',
                        hour12: true
                      })}
                    </span>
                  )}
                  <span className="text-sm">
                    <Prose
                      className="text-sm prose-p:mb-0 prose-ul:mb-0 prose-ul:mt-0"
                      html={text as string}
                    />
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div>
          <p>
            {intl.formatMessage({
              id: 'widgets.messages.noMessages',
              defaultMessage: 'No messages found.'
            })}
          </p>
        </div>
      )}
    </div>
  );
};

export default Card;
