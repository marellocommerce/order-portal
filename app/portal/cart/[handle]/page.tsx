import { Suspense } from 'react';
import {
  getCartDetails,
  getCustomerData,
  getCompanyAddresses,
  getLocale,
  getSalesChannelDetails
} from 'lib/marello';
import { notFound } from 'next/navigation';
import CartItemsSection from 'components/cart/cart-items-section';
import { SetCurrentCartButton } from 'components/cart/set-current-cart-button';
import CartSkeleton from 'components/cart/cart-skeleton';
import { getServerIntl } from 'utils/getServerIntl';

export const runtime = 'edge';

export default async function CartPage(props: { params: Promise<{ handle: string }> }) {
  const params = await props.params;
  const cartDetails = await getCartDetails(params.handle);
  const locale = await getLocale();

  const intl = await getServerIntl(locale);
  if (!cartDetails)
    return (
      <div className="mx-auto max-w-screen-2xl px-4 py-8 md:py-12">
        {intl.formatMessage({
          id: 'shoppingList.notFound',
          defaultMessage: "Shopping list can't be found"
        })}
      </div>
    );

  const customerDataJSON = await getCustomerData();
  const customerData = customerDataJSON ? JSON.parse(customerDataJSON) : null;
  const companyId = customerData?.companyId;

  const addresses = companyId ? await getCompanyAddresses(companyId) : null;
  const salesChannelDetails = await getSalesChannelDetails();
  const currency = salesChannelDetails?.currency || 'EUR';

  const {
    label,
    current,
    items,
    totalQuantity,
    totalItems,
    subtotal,
    grandTotal,
    tax,
    shippingCost
  } = cartDetails;
  const cartData = {
    label: label || '',
    totalQuantity: totalQuantity || 0,
    totalItems: totalItems || 0,
    totals: {
      subtotal: subtotal || '0',
      grandTotal: grandTotal || '0',
      tax: tax || '0',
      shippingCost: shippingCost || '0'
    }
  };

  return (
    <>
      <div className="mx-auto max-w-screen-2xl px-4">
        <div className="py-8 md:py-12 lg:flex-row lg:gap-8">
          <div className="">
            <div className="mb-8 flex items-center gap-x-4">
              <h1 className="text-4xl uppercase">{label}</h1>
              {current === true ? (
                <span className="rounded-full bg-blue-100 px-2 py-1 text-sm font-medium uppercase">
                  {intl.formatMessage({
                    id: 'shoppingList.current.label',
                    defaultMessage: 'Current'
                  })}
                </span>
              ) : (
                <SetCurrentCartButton
                  cart={{ id: params.handle, label, current, totalQuantity, totalItems }}
                  isListPage={true}
                />
              )}
            </div>
            <Suspense fallback={<CartSkeleton />}>
              <CartItemsSection
                cartId={params.handle}
                currency={currency}
                items={items}
                addresses={addresses}
                cartData={cartData}
              />
            </Suspense>
          </div>
        </div>
      </div>
    </>
  );
}
