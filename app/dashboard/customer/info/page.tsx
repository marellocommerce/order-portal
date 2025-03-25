import { getCustomerData } from 'lib/marello';
import { notFound } from 'next/navigation';
export const runtime = 'edge';

export default async function Info() {
  const customerDataJson = await getCustomerData();

  if (!customerDataJson) return notFound();
  const customerData = JSON.parse(customerDataJson);

  const { namePrefix, firstName, lastName, emailLowercase, company } = customerData;

  return (
    <>
      <h1 className="mb-8 text-5xl font-thin uppercase">Account information</h1>
      <div>
        <h2 className="mb-4 text-xl font-semibold">Personal details</h2>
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
        {company && (
          <div>
            <span className="font-medium">Company: </span> {company}
          </div>
        )}
      </div>
    </>
  );
}
