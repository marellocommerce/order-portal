import { getCustomerData, getCompanyAddresses } from 'lib/marello';

export const runtime = 'edge';

export default async function AddressBook() {
  const customerDataJson = await getCustomerData();
  const customerData = customerDataJson ? JSON.parse(customerDataJson) : null;
  const companyId = customerData?.companyId;

  const companyAddresses = companyId ? await getCompanyAddresses(companyId) : null;
  return (
    <>
      <h1 className="mb-8 border-b border-slate-700 pb-4 text-3xl font-thin uppercase">
        Address book
      </h1>
      {companyAddresses && companyAddresses.length > 0 ? (
        <div className="flex flex-col gap-y-2 px-4">
          <div className="grid grid-cols-3 gap-x-4">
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
          <p className="text-center">No addresses found.</p>
        </div>
      )}
    </>
  );
}
