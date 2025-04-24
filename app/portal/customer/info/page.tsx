import { getCustomerData, getCompanyDetails, getCompanyAddresses } from 'lib/marello';
import { notFound } from 'next/navigation';
export const runtime = 'edge';

export default async function Info() {
  const customerDataJson = await getCustomerData();

  if (!customerDataJson) return notFound();
  const customerData = JSON.parse(customerDataJson);

  const { namePrefix, firstName, lastName, emailLowercase, company, companyId } = customerData;

  const companyDetails = companyId ? await getCompanyDetails(companyId) : null;

  const {
    name: companyName,
    companyNumber,
    taxIdentificationNumber,
    discountPercentage,
    paymentTerm
  } = companyDetails || {};

  const companyAddresses = companyId ? await getCompanyAddresses(companyId) : null;

  return (
    <>
      <h1 className="mb-8 text-3xl font-thin uppercase">Account information</h1>
      <div className="flex flex-col gap-y-2">
        <h2 className="mb-2 text-xl font-semibold">Personal details</h2>
        {namePrefix && (
          <div>
            <span className="font-medium">Prefix: </span> {namePrefix}
          </div>
        )}
        {firstName && (
          <div>
            <span className="font-medium">Name: </span> {firstName} {lastName}
          </div>
        )}
        {emailLowercase && (
          <div>
            <span className="font-medium">Email: </span> {emailLowercase}
          </div>
        )}
      </div>
      {companyDetails && (
        <div>
          <div className="flex flex-col gap-y-2">
            <h2 className="mb-2 mt-8 text-xl font-semibold">Company details</h2>
            {companyName && (
              <div>
                <span className="font-medium">Name: </span> {companyName}
              </div>
            )}
            {companyNumber && (
              <div>
                <span className="font-medium">Company number: </span> {companyNumber}
              </div>
            )}
            {taxIdentificationNumber && (
              <div>
                <span className="font-medium">Tax number: </span> {taxIdentificationNumber}
              </div>
            )}
            {discountPercentage && (
              <div>
                <span className="font-medium">Discount: </span> {discountPercentage}%
              </div>
            )}
            {paymentTerm && (
              <div>
                <span className="font-medium">Payment term: </span> {paymentTerm} days
              </div>
            )}
          </div>

          {companyAddresses && (
            <div className="flex flex-col gap-y-2">
              <h2 className="mb-2 mt-8 text-xl font-semibold">Addresses</h2>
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
          )}
        </div>
      )}
    </>
  );
}
