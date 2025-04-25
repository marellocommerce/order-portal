import { XIcon } from 'lucide-react';
import clsx from 'clsx';

export default function CloseMenu({ className }: { className?: string }) {
  return (
    <div className="relative flex h-6 w-6 items-center justify-center rounded-md text-black transition-colors">
      <XIcon className={clsx('h-6 transition-all ease-in-out hover:scale-110 ', className)} />
    </div>
  );
}
