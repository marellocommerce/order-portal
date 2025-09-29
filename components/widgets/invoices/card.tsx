'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { Settings2 } from 'lucide-react';
import { SettingsForm } from 'components/widgets/invoices/settings-form';
import Price from 'components/price';
import clsx from 'clsx';
import { useIntl } from 'react-intl';

const Card = ({ items, currency }: { items: any[]; currency: string }) => {
  const settings = {
    amountToShow: items?.length > 10 ? 10 : items?.length
  };
  const [settingsState, setSettingsState] = useState(settings);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const contentRef = useRef<HTMLDivElement | null>(null);
  const [height, setHeight] = useState(0);
  const intl = useIntl();
  useEffect(() => {
    if (settingsOpen && contentRef.current) {
      setHeight(contentRef.current.scrollHeight);
    } else {
      setHeight(0);
    }
  }, [settingsOpen]);

  const handleCloseSettings = () => {
    setSettingsOpen(false);
  };

  return (
    <div className={clsx('card flex w-full', settingsOpen ? 'gap-y-2' : '')}>
      <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-2xl uppercase">
          {intl.formatMessage({
            id: 'widgets.invoices.title',
            defaultMessage: 'Open invoices'
          })}
        </h2>
        <div className="flex gap-x-2">
          {/* <button type="button" onClick={() => setSettingsOpen(!settingsOpen)}>
            <Settings2 className="h-6 w-6 stroke-1" />
          </button> */}
          <Link href={'/portal/customer/invoices'} className="btn-small btn-secondary">
            {intl.formatMessage({
              id: 'widgets.viewAll',
              defaultMessage: 'View all'
            })}
          </Link>
        </div>
        <div
          className="w-full"
          style={{
            height: `${height}px`,
            overflow: 'hidden',
            transition: 'height 300ms ease'
          }}
        >
          <div ref={contentRef}>
            <SettingsForm settings={settings} handleCloseSettings={handleCloseSettings} />
          </div>
        </div>
      </div>
      {items && items.length > 0 ? (
        <div className="flex flex-col gap-y-2">
          {items.map((item, index) => {
            const dueDate = new Date(item.dueDate);
            const today = new Date();

            dueDate.setHours(0, 0, 0, 0);
            today.setHours(0, 0, 0, 0);

            return (
              <div key={index} className="grid grid-cols-[1fr_64px] gap-x-4">
                <div className="flex flex-col gap-y-1">
                  <div className="flex items-center gap-x-1 font-medium">
                    <span>{item.invoiceNumber}</span> -{' '}
                    <Price currencyCode={currency} amount={item.grandTotal} />
                  </div>
                  <div className="grid grid-cols-2 gap-y-1 text-sm md:w-2/3">
                    <span className="font-medium">
                      {intl.formatMessage({
                        id: 'widgets.invoices.items.invoiceDate',
                        defaultMessage: 'Invoice date'
                      })}
                    </span>
                    <span>
                      {new Date(item.invoicedAt).toLocaleString('en-US', {
                        month: 'short',
                        day: 'numeric',
                        year: 'numeric'
                      })}
                    </span>
                    <span className="font-medium">
                      {intl.formatMessage({
                        id: 'widgets.invoices.items.dueDate',
                        defaultMessage: 'Due date'
                      })}
                    </span>
                    <span
                      className={clsx('', {
                        'text-red-500': dueDate < today
                      })}
                    >
                      {new Date(item.dueDate).toLocaleString('en-US', {
                        month: 'short',
                        day: 'numeric',
                        year: 'numeric'
                      })}
                    </span>
                  </div>
                </div>
                <div>
                  <Link
                    href={`/portal/customer/invoices/${item.id}`}
                    className="btn-small btn-secondary"
                  >
                    {intl.formatMessage({
                      id: 'widgets.items.view',
                      defaultMessage: 'View'
                    })}
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div>
          <p>
            {intl.formatMessage({
              id: 'widgets.invoices.noInvoices',
              defaultMessage: 'No open invoices found.'
            })}
          </p>
        </div>
      )}
    </div>
  );
};

export default Card;
