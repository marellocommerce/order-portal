import { useState } from 'react';
import { getCustomerData } from 'lib/marello';
import CustomerModal from 'components/customer/modal';
import Link from 'next/link';
import { Import } from 'lucide-react';

export default async function Customer({ customerData }: { customerData: any }) {
  return (
    <div className="flex items-center gap-x-4">
      <ul className="flex items-center gap-x-4 font-medium">
        <li className="hidden lg:list-item">
          <a href="/portal/contact" className="uppercase">
            Contact
          </a>
        </li>
        <li className="hidden lg:list-item">
          <a href="/portal/quick-order" className="uppercase">
            Quick order
          </a>
        </li>
      </ul>
      <CustomerModal customer={customerData} />
    </div>
  );
}
