'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { Settings2 } from 'lucide-react';
import { SettingsForm } from 'components/widgets/shipments/settings-form';
import clsx from 'clsx';

const Card = ({ items }: { items: any[] }) => {
  const settings = {
    amountToShow: items.length > 10 ? 10 : items.length
  };
  const [settingsState, setSettingsState] = useState(settings);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const contentRef = useRef<HTMLDivElement | null>(null);
  const [height, setHeight] = useState(0);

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
        <h2 className="text-2xl uppercase">Shipments</h2>
        <div className="flex gap-x-2">
          <button type="button" onClick={() => setSettingsOpen(!settingsOpen)}>
            <Settings2 className="h-6 w-6 stroke-1" />
          </button>
          <Link href={'#'} className="btn-small btn-secondary">
            View all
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
      <div className="flex flex-col gap-y-2">
        {items.map((item, index) => (
          <div key={index} className="grid grid-cols-[1fr_64px]">
            <div className="flex flex-col gap-y-1">
              <span className="font-medium">{item.label}</span>
              <span className="text-sm">
                Shipped:{' '}
                {new Date(item.date).toLocaleString('en-US', {
                  month: 'short',
                  day: 'numeric',
                  year: 'numeric',
                  hour: 'numeric',
                  minute: '2-digit',
                  hour12: true
                })}
              </span>
              <span className="text-sm">
                Track & Trace-code:{' '}
                <a className="text-blue-500 hover:underline" href="#">
                  {item.track_and_trace}
                </a>
              </span>
            </div>
            <div>
              <Link href={'#'} className="btn-small btn-secondary">
                View
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Card;
