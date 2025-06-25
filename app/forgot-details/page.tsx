import Image from 'next/image';
import Link from 'next/link';
import { ChevronLeftIcon } from 'lucide-react';
import { getLocale, getSalesChannelData } from 'lib/marello';
import { getServerIntl } from 'utils/getServerIntl';

export const metadata = {
  title: 'Forgot Details'
};

export default async function ForgotDetailsPage() {
  const locale = await getLocale();
  const intl = await getServerIntl(locale);
  const salesChannelData = await getSalesChannelData();
  const { portal_configuration } = salesChannelData || {};
  const { layout } = portal_configuration || {};

  return (
    <div className="grid min-h-dvh md:grid-cols-[auto_600px]">
      <div
        className="bg-start flex flex-col gap-y-16 bg-login-page bg-cover p-4 md:p-16"
        style={
          layout?.key_visual
            ? { backgroundImage: `url(${process.env.MARELLO_STORE_DOMAIN}${layout?.key_visual})` }
            : undefined
        }
      >
        <div className="flex items-center justify-between">
          <Image
            src={
              layout?.logo
                ? process.env.MARELLO_STORE_DOMAIN + layout?.logo
                : '/images/placeholder-logo-black.png'
            }
            alt={'Login image'}
            width={0}
            height={0}
            sizes="100vw"
            // style={{ width: '100%', height: 'auto' }} // optional
            className="max-h-8 w-auto md:max-h-12"
            priority
          />
          <h1 className="text-2xl uppercase md:text-5xl">
            {intl.formatMessage({
              id: 'login.portal.title',
              defaultMessage: 'Portal'
            })}
          </h1>
        </div>
        <div className="hidden flex-col md:flex xl:text-2xl">
          <span className="font-semibold uppercase">
            {intl.formatMessage({
              id: 'login.portal.subtitle',
              defaultMessage: 'Fast, easy, self-service'
            })}
          </span>
          <span className="font-thin">
            {intl.formatMessage({
              id: 'login.portal.description',
              defaultMessage:
                'One centralized platform for placing orders, tracking their status, and accessing all your essential documents - tracking numbers, recent orders, ordered products, invoices - and a complete library of product resources like descriptions, photos, videos, technical notices, and more.'
            })}
          </span>
        </div>
      </div>
      <div className="bg-white p-16">
        <div className="relative">
          <Link
            href="/login"
            className="absolute bottom-full mb-5 ml-2 font-medium hover:underline"
          >
            <ChevronLeftIcon className="-ml-4 -mt-1 mr-2 inline-block h-4 w-4" />
            Back to login
          </Link>
        </div>
        <div className="flex h-full w-full flex-col ">
          <h1 className="mb-4 pb-8 text-4xl uppercase">Forgot details</h1>
        </div>
      </div>
    </div>
  );
}
