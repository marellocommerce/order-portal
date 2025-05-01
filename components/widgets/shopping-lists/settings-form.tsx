'use client';

import { CheckIcon, XIcon } from 'lucide-react';
import { updateSettings } from 'components/widgets/shopping-lists/actions';

import { useFormState, useFormStatus } from 'react-dom';
import LoadingDots from 'components/loading-dots';
import toast from 'react-hot-toast';

function SaveSettingsButton() {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      onClick={(e: React.FormEvent<HTMLButtonElement>) => {
        if (pending) e.preventDefault();
      }}
      aria-label="Save settings"
      aria-disabled={pending}
    >
      {pending ? (
        <>
          <CheckIcon className="h-5 w-5 text-green-500 opacity-70" />
        </>
      ) : (
        <>
          <CheckIcon className="h-5 w-5 text-green-500" />
        </>
      )}
    </button>
  );
}

export function SettingsForm() {
  const [state, formAction] = useFormState(updateSettings, null);

  return (
    <>
      <form action={formAction} className="flex flex-col gap-y-2 rounded-lg bg-slate-100 px-4 py-4">
        <div className="flex justify-between">
          <h3 className="font-medium">Widget Settings</h3>
          <div className="flex justify-end gap-2">
            <SaveSettingsButton />
            <button type="button" aria-label="Cancel" className="">
              <XIcon className="h-5 w-5 text-red-500" />
            </button>
          </div>
        </div>
        <div className="flex flex-col gap-y-2">
          <label htmlFor="list-amount" className="text-sm ">
            Lists to show
          </label>
          <input
            type="number"
            name="list-amount"
            id="list-amount"
            min={1}
            defaultValue={'3'}
            className="input"
          />
        </div>
      </form>
    </>
  );
}
