'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { Settings2 } from 'lucide-react';
import { SettingsForm } from 'components/widgets/orders/settings-form';
import Price from 'components/price';
import clsx from 'clsx';
import { useIntl } from 'react-intl';

const Card = ({ items, currency }: { items: any[]; currency: string }) => {
  const settings = {
    amountToShow: items.length > 10 ? 10 : items.length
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
            id: 'widgets.orders.title',
            defaultMessage: 'Active orders'
          })}
        </h2>
        <div className="flex gap-x-2">
          {/* <button type="button" onClick={() => setSettingsOpen(!settingsOpen)}>
            <Settings2 className="h-6 w-6 stroke-1" />
          </button> */}
          <Link href={'/portal/customer/orders'} className="btn-small btn-secondary">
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
          {items && items.length
            ? items.map((item, index) => (
                <div key={index} className="grid grid-cols-[1fr_64px]">
                  <div className="flex flex-col gap-y-1">
                    <div className="flex items-center gap-x-1 font-medium">
                      <span>{item.orderNumber}</span>-
                      <Price currencyCode={currency} amount={item.grandTotal} />
                    </div>
                    <span className="text-sm">
                      {new Date(item.purchaseDate).toLocaleString('en-US', {
                        month: 'short',
                        day: 'numeric',
                        year: 'numeric',
                        hour: 'numeric',
                        minute: '2-digit',
                        hour12: true
                      })}
                    </span>
                    <span className="text-sm">{item.orderStatus.name}</span>
                  </div>
                  <div>
                    <Link
                      href={`/portal/customer/orders/${item.id}`}
                      className="btn-small btn-secondary"
                    >
                      {intl.formatMessage({
                        id: 'widgets.items.view',
                        defaultMessage: 'View'
                      })}
                    </Link>
                  </div>
                </div>
              ))
            : null}
        </div>
      ) : (
        <div>
          <p>
            {intl.formatMessage({
              id: 'widgets.orders.noOrders',
              defaultMessage: 'No active orders found.'
            })}
          </p>
        </div>
      )}
    </div>
  );
};

export default Card;
