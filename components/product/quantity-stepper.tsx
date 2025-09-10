'use client';

import { useRef } from 'react';
import { PlusIcon, MinusIcon } from 'lucide-react';
import clsx from 'clsx';

export function QuantityStepper({
  handleChange,
  id,
  value,
  isProductPage,
  availableForSale = true
}: {
  handleChange: any;
  id: string;
  value: number;
  isProductPage?: boolean;
  availableForSale?: boolean;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const buttonClass = `flex shrink-0 justify-center items-center bg-primary disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-slate-800 text-white rounded-lg text-lg ${isProductPage ? 'h-10 w-10 lg:h-12 lg:w-12' : 'h-8 w-8'}`;

  const updateValue = (newValue: number) => {
    handleChange({ target: { value: newValue } }, id);
  };

  return (
    <div className="flex w-full gap-x-2">
      <button
        type="button"
        onClick={() => updateValue(Math.max(0, value - 1))}
        disabled={!availableForSale}
        className={buttonClass}
      >
        <MinusIcon className="h-5 w-5 text-white" />
      </button>
      <input
        type="text"
        pattern="\d*"
        value={value}
        disabled={!availableForSale}
        onChange={(e) => handleChange(e, id)}
        className={clsx({
          'text-center': true,
          'h-10 lg:h-12': isProductPage
        })}
      />
      <button
        type="button"
        onClick={() => updateValue(value + 1)}
        className={buttonClass}
        disabled={!availableForSale}
      >
        <PlusIcon className="h-5 w-5 text-white" />
      </button>
    </div>
  );
}
