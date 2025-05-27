'use client';

import CustomerModal from 'components/customer/modal';
import { RocketIcon } from 'lucide-react';
import { useIntl } from 'react-intl';

export default async function Customer({ customerData }: { customerData: any }) {
  const intl = useIntl();
  return (
    <div className="flex items-center lg:gap-x-4">
      <ul className="flex items-center gap-x-4 font-medium">
        <li className="hidden lg:list-item">
          <a href="/portal/contact" className="uppercase">
            {intl.formatMessage({ id: 'customer.contact', defaultMessage: 'Contact' })}
          </a>
        </li>
        <li>
          <a href="/portal/quick-order" className="uppercase">
            <span className="hidden lg:block">
              {intl.formatMessage({ id: 'customer.quickOrder', defaultMessage: 'Quick order' })}
            </span>
            <RocketIcon className="h-6 w-6 lg:hidden" />
          </a>
        </li>
      </ul>
      <CustomerModal customer={customerData} />
    </div>
  );
}
