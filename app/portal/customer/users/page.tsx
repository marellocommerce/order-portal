import { getCustomerData, getCompanyUsers, getSalesChannelDetails } from 'lib/marello';
import { getServerIntl } from 'utils/getServerIntl';
import clsx from 'clsx';

export default async function Users() {
  const customerDataJson = await getCustomerData();
  const customerData = customerDataJson ? JSON.parse(customerDataJson) : null;
  const companyId = customerData?.companyId;
  const currentUser = customerData?.emailLowercase;
  const salesChannelData = await getSalesChannelDetails();
  const localeRaw = salesChannelData?.locale || 'en';
  const locale = localeRaw.split('_')[0];

  const intl = await getServerIntl(locale);

  const companyUsers = companyId ? await getCompanyUsers(companyId) : null;

  // sort currentUser as first
  if (companyUsers && companyUsers.length > 0) {
    const currentUserIndex = companyUsers.findIndex((user: any) => user.id === currentUser);
    if (currentUserIndex > -1) {
      const [currentUser] = companyUsers.splice(currentUserIndex, 1);
      companyUsers.unshift(currentUser);
    }
  }

  return (
    <>
      <h1 className="mb-8 border-b border-slate-700 pb-4 text-2xl uppercase md:text-3xl">
        {intl.formatMessage({
          id: 'customer.users.title',
          defaultMessage: 'Users'
        })}
      </h1>
      {companyUsers && companyUsers.length > 0 ? (
        <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 md:px-4">
          {companyUsers.map((user: any, index: number) => (
            <div
              key={index}
              className={clsx(
                'rounded-lg p-4',
                user.id === currentUser ? 'bg-blue-100' : 'bg-slate-100'
              )}
            >
              <div className="flex gap-x-1">{user.id}</div>
              <div className="flex gap-x-1">
                {user.attributes.firstName} {user.attributes.lastName}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div>
          <p className="text-center">
            {intl.formatMessage({
              id: 'customer.users.notFound',
              defaultMessage: 'No users found.'
            })}
          </p>
        </div>
      )}
    </>
  );
}
