import LogoutButton from './logout-button';
import { getCustomerData, getSalesChannelDetails } from 'lib/marello';
import { UserIcon } from '@heroicons/react/24/outline';

export default async function Customer() {
  const customerData = await getCustomerData();
  const salesChannelDetails = await getSalesChannelDetails();

  if (!customerData) {
    return;
  }

  const customer = JSON.parse(customerData);

  const { name } = salesChannelDetails;
  const { firstName, lastName, namePrefix } = customer;

  return (
    <div className="flex items-center gap-x-4">
      <ul className="flex items-center gap-x-4 font-semibold">
        <li>
          <LogoutButton />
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
      </ul>
      <div className="flex w-64 items-center border-l border-l-slate-800">
        <button className="flex p-4">
          <UserIcon className="h-6 w-6" />
        </button>
        <div className="flex flex-col leading-tight">
          <span>
            {namePrefix} {firstName} {lastName}
          </span>
          <span>{name}</span>
        </div>
      </div>
    </div>
  );
}
