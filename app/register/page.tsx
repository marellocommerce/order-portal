import Image from 'next/image';
import RegisterForm from './register-form';
import { ChevronLeftIcon } from 'lucide-react';
import Link from 'next/link';
import { getLocale, getSalesChannelData } from 'lib/marello';
import { getServerIntl } from 'utils/getServerIntl';

export const metadata = {
  title: 'Register'
};

export default async function RegisterPage() {
  const locale = await getLocale();
  const intl = await getServerIntl(locale);
  const salesChannelData = await getSalesChannelData();
  const { portal_configuration } = salesChannelData || {};
  const { layout } = portal_configuration || {};

  return (
    <div className="grid min-h-dvh xl:grid-cols-[600px_minmax(0px,1fr)]">
      <div
        className="flex flex-col gap-y-16 bg-login-page bg-cover bg-center p-4 md:p-16"
        style={
          layout?.key_visual
            ? { backgroundImage: `url(${process.env.MARELLO_STORE_DOMAIN}${layout?.key_visual})` }
            : undefined
        }
      >
        <div className="flex flex-wrap items-center justify-center gap-4">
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
        </div>
      </div>
      <div className="bg-white p-4 md:p-16">
        <div className="relative">
          <Link
            href="/login"
            className="bottom-full mb-5 ml-2 block font-medium hover:underline xl:absolute"
          >
            <ChevronLeftIcon className="-ml-4 -mt-1 mr-2 inline-block h-4 w-4" />
            Back to login
          </Link>
        </div>
        <div className="flex h-full w-full flex-col ">
          <h1 className="mb-4 border-b border-slate-700 pb-8 text-2xl uppercase md:text-4xl">
            New Customer Request
          </h1>
          <div>
            To better understand your company’s needs and determine how we can support your
            business, please provide a brief overview of your organization. Let us know which
            industry you operate in, what type of products or services you offer, and how you intend
            to use or distribute our products.
          </div>
          <RegisterForm />
        </div>
      </div>
    </div>
  );
}
