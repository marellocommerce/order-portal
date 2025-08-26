'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { Settings2 } from 'lucide-react';
import { SettingsForm } from 'components/widgets/new-products/settings-form';
import Price from 'components/price';
import Image from 'next/image';
import clsx from 'clsx';
import { ProductInventory } from 'components/product/product-inventory';
import { useIntl } from 'react-intl';

const Card = ({ items, discount }: { items: any[]; discount: number }) => {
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
            id: 'widgets.newProducts.title',
            defaultMessage: 'New products'
          })}
        </h2>
        <div className="flex gap-x-2">
          {/* <button type="button" onClick={() => setSettingsOpen(!settingsOpen)}>
            <Settings2 className="h-6 w-6 stroke-1" />
          </button> */}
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
      <div className="flex flex-col gap-y-2">
        {items && items.length
          ? items.map((item, index) => {
              const { id, attributes, prices, name, image, inventoryData, variantAttributes } =
                item;

              return (
                <div key={index} className="grid grid-cols-[80px_1fr_64px] items-start gap-2">
                  <div className="relative inline-block aspect-square w-full border border-slate-500">
                    {image && image.media_url && (
                      <Image
                        alt={name}
                        className={clsx('relative h-full object-contain')}
                        src={image.media_url}
                        fill
                        sizes="(min-width: 768px) 33vw, (min-width: 640px) 50vw, 100vw"
                      />
                    )}
                  </div>
                  <div>
                    <div className="font-medium">{name}</div>
                    <div className="flex flex-col text-sm">
                      <div className="mb-1">{item.id}</div>
                      <div className="flex items-center gap-x-1">
                        <span className="font-medium">
                          {intl.formatMessage({
                            id: 'pricing.netPrice.label',
                            defaultMessage: 'Net Price'
                          })}
                          :
                        </span>
                        <Price
                          className=""
                          amount={
                            prices?.default
                              ? discount > 0
                                ? (
                                    Number(prices.default) -
                                    (Number(prices.default) * discount) / 100
                                  ).toFixed(2)
                                : prices.default
                              : '0'
                          }
                          currencyCode={'EUR'}
                        />
                      </div>
                    </div>
                  </div>
                  <Link href={`/portal/product/${item.id}`} className="btn-small btn-secondary">
                    {intl.formatMessage({
                      id: 'widgets.items.view',
                      defaultMessage: 'View'
                    })}
                  </Link>
                </div>
              );
            })
          : null}
      </div>
    </div>
  );
};

export default Card;
