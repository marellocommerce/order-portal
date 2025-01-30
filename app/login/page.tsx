'use client';

import { FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import { authorizeUser } from 'lib/marello';
import Image from 'next/image';

export default function LoginPage() {
  const router = useRouter();

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const email = formData.get('email');

    const isAuthorized = await authorizeUser(email as string);

    if (isAuthorized) {
      router.push('/dashboard');
    }
  }

  return (
    <div className="grid min-h-dvh grid-cols-[auto_600px]">
      <div className="flex flex-col gap-y-16 bg-login-page bg-cover bg-center p-16">
        <div className="flex items-center justify-between">
          <Image
            src="/images/placeholder-logo-white.png"
            alt={'Login image'}
            width={160}
            height={48}
          />
          <h1 className="text-5xl font-thin text-white">ORDER PORTAL</h1>
        </div>
        <div className="flex flex-col text-2xl text-white">
          <span className="font-semibold">FAST, EASY, SELF-SERVICE</span>
          <span className="font-thin">
            One centralized platform for placing orders, tracking their status, and accessing all
            your essential documents - tracking numbers, recent orders, ordered products, invoices -
            and a complete library of product resources like descriptions, photos, videos, technical
            notices, and more.
          </span>
        </div>
      </div>
      <div className="bg-white p-16">
        <div className="flex items-center justify-end gap-x-4">
          <span>Don't have an account?</span>
          <a
            href="/signup"
            className="w-full max-w-[160px] rounded-lg border border-gray-900 px-4 py-2 text-center font-bold leading-none hover:bg-gray-900 hover:text-white"
          >
            Register
          </a>
        </div>
        <div className="flex h-full w-full items-center">
          <form onSubmit={handleSubmit} className="flex w-full flex-col">
            <div>
              <div className="flex items-center gap-x-2 text-sm">
                <label className="font-semibold" htmlFor="email">
                  Username
                </label>
                <input
                  className="h-8 w-full border border-slate-600 p-2"
                  type="email"
                  name="email"
                  placeholder="Username"
                  required
                />
              </div>
            </div>
            <button
              className="ml-auto mt-4 w-full max-w-[160px] rounded-lg bg-amber-500 px-4 py-2 font-bold leading-none text-white hover:bg-amber-600"
              type="submit"
            >
              Log in
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
