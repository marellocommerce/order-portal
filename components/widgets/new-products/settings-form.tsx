'use client';
import { useActionState } from 'react';

import { CheckIcon, XIcon } from 'lucide-react';
import { updateSettings } from 'components/widgets/shopping-lists/actions';

import { useFormStatus } from 'react-dom';
import LoadingDots from 'components/loading-dots';
import toast from 'react-hot-toast';

function SaveSettingsButton({ handleCloseSettings }: { handleCloseSettings: () => void }) {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      onClick={(e: React.FormEvent<HTMLButtonElement>) => {
        handleCloseSettings();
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

export function SettingsForm({
  settings,
  handleCloseSettings
}: {
  settings: any;
  handleCloseSettings: () => void;
}) {
  const [state, formAction] = useActionState(updateSettings, null);
  const { amountToShow } = settings;
  return (
    <>
      <form action={formAction} className="flex flex-col gap-y-2 rounded-lg bg-slate-100 px-4 py-4">
        <div className="flex justify-between">
          <h3 className="font-medium">Widget Settings</h3>
          <div className="flex justify-end gap-2">
            <SaveSettingsButton handleCloseSettings={handleCloseSettings} />
            <button type="button" aria-label="Cancel" className="" onClick={handleCloseSettings}>
              <XIcon className="h-5 w-5 text-red-500" />
            </button>
          </div>
        </div>
        <div className="flex flex-col gap-y-2">
          <label htmlFor="list-amount" className="text-sm ">
            Items to show
          </label>
          <input
            type="number"
            name="list-amount"
            id="list-amount"
            min={1}
            defaultValue={amountToShow ? amountToShow : '4'}
            className="input"
          />
        </div>
      </form>
    </>
  );
}
