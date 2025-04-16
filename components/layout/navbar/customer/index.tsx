import LogoutButton from './logout-button';
import { getCustomerData } from 'lib/marello';
import { UserIcon } from 'lucide-react';

export default async function Customer() {
  const customerData = await getCustomerData();

  if (!customerData) {
    return;
  }

  const customer = JSON.parse(customerData);

  const { company, firstName, lastName, namePrefix } = customer;

  return (
    <div className="flex items-center gap-x-4">
      <ul className="flex items-center gap-x-4 font-medium">
        <li>
          <LogoutButton />
        </li>
        <li className="hidden lg:list-item">
          <a href="/dashboard/contact" className="uppercase">
            Contact
          </a>
        </li>
        <li className="hidden lg:list-item">
          <a href="/dashboard/customer/orders" className="uppercase">
            My orders
          </a>
        </li>
        <li className="hidden lg:list-item">
          <a href="/dashboard/customer/info" className="uppercase">
            My account
          </a>
        </li>
        <li className="hidden lg:list-item">
          <a href="/dashboard/quick-order" className="uppercase">
            Quick order
          </a>
        </li>
      </ul>
      <div className="flex items-center border-l-slate-800 lg:w-64 lg:border-l">
        <a href="/dashboard/customer/info" className="flex p-2 lg:p-4">
          <UserIcon className="h-6 w-6" />
        </a>
        <div className="hidden flex-col leading-tight lg:flex">
          <span>
            {namePrefix} {firstName} {lastName}
          </span>
          <span>{company}</span>
        </div>
      </div>
    </div>
  );
}
