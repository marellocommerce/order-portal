import { getCustomerData, getCompanyDetails, getLocale } from 'lib/marello';
import { notFound } from 'next/navigation';
import { getServerIntl } from 'utils/getServerIntl';
import type { Metadata } from 'next';

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const intl = await getServerIntl(locale);

  return {
    title: intl.formatMessage({ id: 'customer.menu.profile.label', defaultMessage: 'My Profile' })
  };
}

export default async function Info() {
  const customerDataJson = await getCustomerData();

  if (!customerDataJson) return notFound();
  const customerData = JSON.parse(customerDataJson);
  const locale = await getLocale();

  const intl = await getServerIntl(locale);

  const { namePrefix, firstName, lastName, emailLowercase, companyId } = customerData;

  const companyDetails = companyId ? await getCompanyDetails(companyId) : null;

  const {
    name: companyName,
    companyNumber,
    taxIdentificationNumber,
    discountPercentage,
    paymentTerm
  } = companyDetails || {};

  return (
    <>
      <h1 className="mb-8 border-b border-slate-700 pb-4 text-2xl uppercase md:text-3xl">
        {intl.formatMessage({
          id: 'customer.account.title',
          defaultMessage: 'Account information'
        })}
      </h1>
      <div className="flex flex-col gap-y-2 md:px-4">
        <h2 className="mb-2 text-xl font-semibold">
          {intl.formatMessage({
            id: 'customer.account.details.title',
            defaultMessage: 'Personal details'
          })}
        </h2>
        {namePrefix && (
          <div>
            <span className="font-medium">
              {intl.formatMessage({
                id: 'namePrefix.label',
                defaultMessage: 'Name prefix'
              })}
              :
            </span>{' '}
            {namePrefix}
          </div>
        )}
        {firstName && (
          <div>
            <span className="font-medium">
              {intl.formatMessage({
                id: 'name.label',
                defaultMessage: 'Name'
              })}
              :
            </span>{' '}
            {firstName} {lastName}
          </div>
        )}
        {emailLowercase && (
          <div>
            <span className="font-medium">
              {intl.formatMessage({
                id: 'email.label',
                defaultMessage: 'Email'
              })}
              :
            </span>{' '}
            {emailLowercase}
          </div>
        )}
      </div>
      {companyDetails && (
        <div>
          <div className="flex flex-col gap-y-2 md:px-4">
            <h2 className="mb-2 mt-4 text-xl font-semibold md:mt-8">
              {intl.formatMessage({
                id: 'customer.account.company.title',
                defaultMessage: 'Company details'
              })}
            </h2>
            {companyName && (
              <div>
                <span className="font-medium">
                  {intl.formatMessage({
                    id: 'name.label',
                    defaultMessage: 'Name'
                  })}
                  :
                </span>{' '}
                {companyName}
              </div>
            )}
            {companyNumber && (
              <div>
                <span className="font-medium">
                  {intl.formatMessage({
                    id: 'customer.account.company.number.label',
                    defaultMessage: 'Company Number'
                  })}
                  :{' '}
                </span>{' '}
                {companyNumber}
              </div>
            )}
            {taxIdentificationNumber && (
              <div>
                <span className="font-medium">
                  {intl.formatMessage({
                    id: 'customer.account.company.taxNumber.label',
                    defaultMessage: 'Tax Number'
                  })}
                  :{' '}
                </span>{' '}
                {taxIdentificationNumber}
              </div>
            )}
            {discountPercentage && (
              <div>
                <span className="font-medium">
                  {intl.formatMessage({
                    id: 'customer.account.company.discount.label',
                    defaultMessage: 'Discount'
                  })}
                  :{' '}
                </span>{' '}
                {discountPercentage}%
              </div>
            )}
            {paymentTerm && (
              <div>
                <span className="font-medium">
                  {intl.formatMessage({
                    id: 'customer.account.company.paymentTerm.label',
                    defaultMessage: 'Payment Term'
                  })}
                  :{' '}
                </span>
                {intl.formatMessage(
                  {
                    id: 'customer.account.company.paymentTerm.value',
                    defaultMessage: '{paymentTerm} days'
                  },
                  { paymentTerm }
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
