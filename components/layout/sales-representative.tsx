'use client';

import { PhoneIcon, MailIcon } from 'lucide-react';
import Image from 'next/image';

export default function SalesRepresentative({ salesRep }: { salesRep: any }) {
  if (!salesRep) {
    return null;
  }

  const { name, role, phone, email, image } = salesRep;

  return (
    <div className="rounded-lg bg-white p-4">
      <h3 className="mb-2 border-b border-gray-400 pb-2 text-xl font-medium">Contact</h3>
      <div className="grid grid-cols-[80px_1fr] gap-x-4">
        <Image
          src={image}
          alt={'Sales representative image'}
          width={80}
          height={80}
          className="rounded-full"
          priority
        />
        <ul>
          {name && <li className="text-sm font-medium text-slate-900">{name}</li>}
          {role && <li className="text-sm">{role}</li>}
          {phone && (
            <li className="flex items-center gap-x-1 text-sm">
              <PhoneIcon className="mr-1 inline-block h-4 w-4" />
              <a href={`tel:`} className="hover:underline">
                {phone}
              </a>
            </li>
          )}
          {email && (
            <li className="flex items-center gap-x-1 text-sm">
              <MailIcon className="mr-1 inline-block h-4 w-4" />
              <a href={`mailto:`} className="hover:underline">
                {email}
              </a>
            </li>
          )}
        </ul>
      </div>
    </div>
  );
}
