import Image from 'next/image';
import { getLocale, getSalesChannelData } from 'lib/marello';
import { getServerIntl } from 'utils/getServerIntl';
import LoginForm from './login-form';
import type { Viewport } from 'next';

export const metadata = {
  title: 'Login'
};

export default async function LoginPage() {
  const locale = await getLocale();
  const intl = await getServerIntl(locale);
  const salesChannelData = await getSalesChannelData();
  const { portal_configuration } = salesChannelData || {};
  const { layout } = portal_configuration || {};

  return (
    <div className="grid min-h-dvh xl:grid-cols-[auto_600px]">
      <div
        className="flex flex-col gap-y-16 bg-login-page bg-cover bg-center p-4 md:p-16"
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
            height={96}
            sizes="100vw"
            // style={{ width: '100%', height: 'auto' }} // optional
            className="h-full max-h-8 w-auto md:max-h-24 md:max-w-[320px]"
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
      <div className="bg-white p-4 md:p-16">
        <div className="flex items-center justify-end gap-x-4">
          <span>
            {intl.formatMessage({
              id: 'login.register.text',
              defaultMessage: "Don't have an account?"
            })}
          </span>
          <a
            href="/register"
            className="w-full max-w-[160px] rounded-lg border border-gray-900 px-4 py-2 text-center font-medium leading-none hover:bg-gray-900 hover:text-white"
          >
            {intl.formatMessage({
              id: 'login.register.button',
              defaultMessage: 'Register'
            })}
          </a>
        </div>
        <div className="flex h-full w-full items-center">
          <LoginForm />
        </div>
      </div>
    </div>
  );
}
