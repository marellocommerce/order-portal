'use client';

import { useIntl } from 'react-intl';
import { FormEvent, useState } from 'react';
import { useRouter } from 'next/navigation';
import { authorizeUser, getCart } from 'lib/marello';
import toast from 'react-hot-toast';

export default function LoginForm() {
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
  );
}
