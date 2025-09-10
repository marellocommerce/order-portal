'use client';

import { PhoneIcon, MailIcon } from 'lucide-react';
import Image from 'next/image';
import { useIntl } from 'react-intl';

export default function SalesRepresentative({ salesRep }: { salesRep: any }) {
  if (!salesRep) {
    return null;
  }

  const intl = useIntl();

  const { firstName, lastName, title, phone, email, image } = salesRep;

  const formatPhoneNumber = (phone: string) => {
    return 'tel:' + phone.replace(/[^+\d]/g, '');
  };

  return (
    <div className="rounded-lg bg-white p-4">
      <h3 className="mb-2 border-b border-gray-400 pb-2 text-xl font-medium">
        {intl.formatMessage({
          id: 'footer.sales_representative.title',
          defaultMessage: 'Contact'
        })}
      </h3>
      <div className="grid grid-cols-[80px_1fr] gap-x-4">
        {image ? (
          <Image
            src={`data:image/jpeg;base64,${image}`}
            alt={'Sales representative image'}
            width={80}
            height={80}
            className="rounded-full"
            loading="lazy"
          />
        ) : (
          <div></div>
        )}
        <ul>
          {firstName && (
            <li className="text-sm font-medium text-slate-900">
              {firstName} {lastName}
            </li>
          )}
          {title && <li className="text-sm">{title}</li>}
          {phone && (
            <li className="flex items-center gap-x-1 text-sm">
              <PhoneIcon className="mr-1 inline-block h-4 w-4" />
              <a href={formatPhoneNumber(phone)} className="hover:underline">
                {phone}
              </a>
            </li>
          )}
          {email && (
            <li className="flex items-center gap-x-1 text-sm">
              <MailIcon className="mr-1 inline-block h-4 w-4" />
              <a href={`mailto:${email}`} className="hover:underline">
                {email}
              </a>
            </li>
          )}
        </ul>
      </div>
    </div>
  );
}
