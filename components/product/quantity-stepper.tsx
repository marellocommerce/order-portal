'use client';

import { useRef } from 'react';
import { PlusIcon, MinusIcon } from '@heroicons/react/24/solid';

export function QuantityStepper({
  handleChange,
  id,
  value
}: {
  handleChange: any;
  id: string;
  value: number;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const buttonClass =
    'flex shrink-0 justify-center items-center w-8 h-8 bg-slate-600 text-white rounded-lg text-lg';

  const updateValue = (newValue: number) => {
    handleChange({ target: { value: newValue } }, id);
  };

  return (
    <div className="flex gap-x-2">
      <button
        type="button"
        onClick={() => updateValue(Math.max(0, value - 1))}
        className={buttonClass}
      >
        <MinusIcon className="h-4 w-4 text-white" />
      </button>
      <input
        type="text"
        pattern="\d*"
        value={value}
        onChange={(e) => handleChange(e, id)}
        className="max-w-[72px] text-center"
      />
      <button type="button" onClick={() => updateValue(value + 1)} className={buttonClass}>
        <PlusIcon className="h-5 w-5 text-white" />
      </button>
    </div>
  );
}
