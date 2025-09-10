import Image from 'next/image';
import { getLocale, getSalesChannelData } from 'lib/marello';
import { getServerIntl } from 'utils/getServerIntl';
import LoginForm from './login-form';
import type { Viewport } from 'next';
import RegisterForm from 'components/customer/register-form';
import ForgotPasswordForm from 'components/customer/forgot-password-form';
import clsx from 'clsx';

export const metadata = {
  title: 'Login'
};

export default async function LoginPage() {
  const locale = await getLocale();
  const intl = await getServerIntl(locale);
  const salesChannelData = await getSalesChannelData();
  const {
    portal_configuration,
    content_block_welcome,
    content_block_register
  }: {
    portal_configuration: any | undefined;
    content_block_welcome: string | undefined;
    content_block_register: string | undefined;
  } = salesChannelData || {};
  const { layout } = portal_configuration || {};

  const logo = layout?.login_logo
    ? `${process.env.MARELLO_STORE_DOMAIN}${layout.login_logo}`
    : layout?.default_logo
      ? `${process.env.MARELLO_STORE_DOMAIN}${layout.default_logo}`
      : '/images/placeholder-logo-black.png';
  return (
    <div className="box-border grid min-h-screen xl:grid-cols-[auto_600px]">
      <div
        className="flex flex-col gap-y-16 bg-login-page bg-cover bg-center p-4 md:p-16"
        style={
          layout?.key_visual
            ? { backgroundImage: `url(${process.env.MARELLO_STORE_DOMAIN}${layout?.key_visual})` }
            : undefined
        }
      >
        <div className="flex flex-wrap items-center justify-between">
          <Image
            src={logo}
            alt={'Login image'}
            width={0}
            height={96}
            sizes="100vw"
            style={{ width: 'auto', height: 'auto' }} // optional
            className="max-h-8 w-auto max-w-[320px] md:max-h-24"
            priority
          />
          <h1
            className={clsx(
              'text-2xl uppercase md:text-5xl',
              layout?.login_text_theme === 'dark'
                ? 'text-black'
                : 'text-white [text-shadow:_0_1px_2px_rgb(0_0_0_/_0.3)]'
            )}
          >
            {intl.formatMessage({
              id: 'login.portal.title',
              defaultMessage: 'Portal'
            })}
          </h1>
        </div>
        <div
          className={clsx(
            'hidden flex-col md:flex xl:text-2xl',
            layout?.login_text_theme === 'dark'
              ? 'text-black'
              : 'text-white [text-shadow:_0_1px_2px_rgb(0_0_0_/_0.3)]'
          )}
        >
          {content_block_welcome && (
            <span className="font-thin">
              {<div dangerouslySetInnerHTML={{ __html: content_block_welcome as string }} />}
            </span>
          )}
        </div>
      </div>
      <div className="bg-white p-4 md:p-16">
        <RegisterForm content={content_block_register} />
        <div className="flex h-full w-full flex-col items-center justify-center">
          <LoginForm />
          <ForgotPasswordForm />
        </div>
      </div>
    </div>
  );
}
