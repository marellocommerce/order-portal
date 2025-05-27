'use client';

import { FormEvent, useState } from 'react';
import { useRouter } from 'next/navigation';
import { authorizeUser, getCart } from 'lib/marello';
import Image from 'next/image';
import toast from 'react-hot-toast';
import { useIntl } from 'react-intl';

export default function LoginPage() {
  const router = useRouter();
  const [loginNotFound, setLoginNotFound] = useState(false);
  const intl = useIntl();
  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const email = formData.get('email');
    const password = formData.get('password');

    const authorization = await authorizeUser(email as string, password as string);

    if (authorization.error) {
      if (authorization.status === 401) {
        toast.error('Something went wrong, please try again');
      } else if (authorization.status === 403) {
        setLoginNotFound(true);
        toast.error('Invalid username or password');
      }
      return;
    }
    setLoginNotFound(false);
    const hasCart = await getCart();

    if (!authorization.error && hasCart) {
      router.push('/portal');
    }
  }

  return (
    <div className="grid min-h-dvh xl:grid-cols-[auto_600px]">
      <div className="flex flex-col gap-y-16 bg-login-page bg-cover bg-center p-4 md:p-16">
        <div className="flex items-center justify-between">
          <Image
            src="/images/placeholder-logo-black.png"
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
          <form onSubmit={handleSubmit} className="flex w-full flex-col">
            <div className="flex flex-col gap-y-2">
              <div className="grid grid-cols-[1fr_2fr] items-center gap-x-6 text-sm">
                <label className="text-end font-semibold" htmlFor="email">
                  {intl.formatMessage({
                    id: 'login.form.username.label',
                    defaultMessage: 'Username'
                  })}
                </label>
                <input
                  className={loginNotFound ? 'input-error' : ''}
                  type="email"
                  name="email"
                  placeholder={intl.formatMessage({
                    id: 'login.form.username.placeholder',
                    defaultMessage: 'Username'
                  })}
                  required
                />
              </div>
              <div className="grid grid-cols-[1fr_2fr] items-center gap-x-6 text-sm">
                <label className="text-end font-semibold" htmlFor="email">
                  {intl.formatMessage({
                    id: 'login.form.password.label',
                    defaultMessage: 'Password'
                  })}
                </label>
                <input
                  className={loginNotFound ? 'input-error' : ''}
                  type="password"
                  name="password"
                  placeholder={intl.formatMessage({
                    id: 'login.form.password.placeholder',
                    defaultMessage: 'Password'
                  })}
                  required
                />
              </div>
            </div>
            <button
              className="ml-auto mt-4 h-8 w-full max-w-[160px] rounded-lg bg-slate-700 font-medium text-white hover:bg-slate-800"
              type="submit"
            >
              {intl.formatMessage({
                id: 'login.form.button',
                defaultMessage: 'Log in'
              })}
            </button>
            <div className="mt-4 flex justify-end">
              <p>
                {intl.formatMessage(
                  {
                    id: 'login.forgotDetails',
                    defaultMessage: 'Forgot your username or password? Click <link>here</link>.'
                  },
                  {
                    link: (chunks: React.ReactNode) => (
                      <a href="/forgot-details" className="underline">
                        {chunks}
                      </a>
                    )
                  }
                )}
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
