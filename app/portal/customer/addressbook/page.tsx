import { getCustomerData, getCompanyAddresses, getSalesChannelDetails } from 'lib/marello';
import { getServerIntl } from 'utils/getServerIntl';

export default async function AddressBook() {
  const customerDataJson = await getCustomerData();
  const customerData = customerDataJson ? JSON.parse(customerDataJson) : null;
  const companyId = customerData?.companyId;
  const salesChannelData = await getSalesChannelDetails();
  const localeRaw = salesChannelData?.locale || 'en';
  const locale = localeRaw.split('_')[0];

  const intl = await getServerIntl(locale);

  const companyAddresses = companyId ? await getCompanyAddresses(companyId) : null;
  return (
    <>
      <h1 className="mb-8 border-b border-slate-700 pb-4 text-2xl uppercase md:text-3xl">
        {intl.formatMessage({
          id: 'customer.addressbook.title',
          defaultMessage: 'Address Book'
        })}
      </h1>
      {companyAddresses && companyAddresses.length > 0 ? (
        <div className="flex flex-col gap-y-2 md:px-4">
          <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
            {companyAddresses.map((address: any, index: number) => (
              <div key={index} className="rounded-lg bg-slate-100 p-4">
                <div>
                  {address.street} {address.houseNumber}
                </div>
                <div>
                  {address.postalCode} {address.city}
                </div>
                <div>{address.country}</div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div>
          <p className="text-center">
            {intl.formatMessage({
              id: 'customer.addressbook.notFound',
              defaultMessage: 'No addresses found.'
            })}
          </p>
        </div>
      )}
    </>
  );
}
