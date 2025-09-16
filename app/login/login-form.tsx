'use client';

import { useIntl } from 'react-intl';
import { FormEvent, useState } from 'react';
import { useRouter } from 'next/navigation';
import { authorizeUser, getCart } from 'lib/marello';
import toast from 'react-hot-toast';
import LoadingDots from 'components/loading-dots';
import clsx from 'clsx';

export default function LoginForm() {
  const router = useRouter();
  const [loginNotFound, setLoginNotFound] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const intl = useIntl();

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsLoading(true);

    const formData = new FormData(event.currentTarget);
    const email = formData.get('email');
    const password = formData.get('password');

    const authorization = await authorizeUser(email as string, password as string);

    if (authorization.error) {
      if (authorization.status === 403) {
        setLoginNotFound(true);
        toast.error('Invalid username or password');
      } else {
        toast.error('Something went wrong, please try again');
      }
      setIsLoading(false);
      return;
    }
    setLoginNotFound(false);
    const hasCart = await getCart();

    if (!authorization.error && hasCart) {
      if (authorization.redirectTo) {
        router.push(authorization.redirectTo);
      } else {
        router.push('/portal');
      }
    }
  }

  return (
    <>
      <form onSubmit={handleSubmit} className="flex w-full flex-col">
        <div className="flex flex-col gap-y-2">
          <div className="grid grid-cols-[120px_1fr] items-center justify-end gap-x-4 text-sm md:grid-cols-[142px_290px] md:gap-x-6">
            <label className="text-end font-semibold" htmlFor="email">
              {intl.formatMessage({
                id: 'login.form.username.label',
                defaultMessage: 'Username'
              })}
            </label>
            <input
              className={clsx('', loginNotFound ? 'input-error' : '')}
              type="email"
              name="email"
              placeholder={intl.formatMessage({
                id: 'login.form.username.placeholder',
                defaultMessage: 'Username'
              })}
              required
            />
          </div>
          <div className="grid grid-cols-[120px_1fr] items-center justify-end gap-x-4 text-sm md:grid-cols-[142px_290px] md:gap-x-6">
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
        <button className="btn btn-primary ml-auto mt-4 h-8 w-full max-w-[160px]" type="submit">
          {isLoading ? (
            <LoadingDots className="bg-white" />
          ) : (
            intl.formatMessage({
              id: 'login.form.button',
              defaultMessage: 'Login'
            })
          )}
        </button>
      </form>
    </>
  );
}
