import LogoutButton from './logout-button';
import { getCustomerData } from 'lib/marello';
import { UserIcon } from '@heroicons/react/24/outline';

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
        <li>
          <a href="/dashboard/contact" className="uppercase">
            Contact
          </a>
        </li>
        <li>
          <a href="/dashboard/customer/orders" className="uppercase">
            My orders
          </a>
        </li>
        <li>
          <a href="/dashboard/customer/info" className="uppercase">
            My account
          </a>
        </li>
        <li>
          <a href="/dashboard/quick-order" className="uppercase">
            Quick order
          </a>
        </li>
      </ul>
      <div className="flex w-64 items-center border-l border-l-slate-800">
        <button className="flex p-4">
          <UserIcon className="h-6 w-6" />
        </button>
        <div className="flex flex-col leading-tight">
          <span>
            {namePrefix} {firstName} {lastName}
          </span>
          <span>{company}</span>
        </div>
      </div>
    </div>
  );
}
