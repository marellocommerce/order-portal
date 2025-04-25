import { getCustomerData, getCompanyAddresses } from 'lib/marello';

export default async function AddressBook() {
  const customerDataJson = await getCustomerData();
  const customerData = customerDataJson ? JSON.parse(customerDataJson) : null;
  const companyId = customerData?.companyId;

  const companyAddresses = companyId ? await getCompanyAddresses(companyId) : null;
  return (
    <>
      <h1 className="mb-8 border-b border-slate-700 pb-4 text-2xl font-thin uppercase md:text-3xl">
        Address book
      </h1>
      {companyAddresses && companyAddresses.length > 0 ? (
        <div className="flex flex-col gap-y-2 px-4">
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
          <p className="text-center">No addresses found.</p>
        </div>
      )}
    </>
  );
}
