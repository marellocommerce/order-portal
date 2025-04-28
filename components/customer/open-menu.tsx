import { UserIcon } from 'lucide-react';
import clsx from 'clsx';

export default function OpenMenu({ className, customer }: { className?: string; customer?: any }) {
  if (!customer) {
    return null;
  }

  const { company, firstName, lastName, namePrefix } = customer;
  return (
    <div className="relative flex items-center gap-x-4 py-2 pl-4">
      <UserIcon className={clsx('h-10 shrink-0 ', className)} />

      <div className="hidden flex-col text-start leading-tight lg:flex">
        <span>
          {namePrefix} {firstName} {lastName}
        </span>
        <span>{company}</span>
      </div>
    </div>
  );
}
