'use client';

import { useRouter } from 'next/navigation';
import Image from 'next/image';
import RegisterForm from './register-form';
import { ChevronLeftIcon } from 'lucide-react';
import Link from 'next/link';

export default function RegisterPage() {
  const router = useRouter();

  // async function handleSubmit(event: FormEvent<HTMLFormElement>) {
  //   event.preventDefault();

  //   const formData = new FormData(event.currentTarget);
  //   const email = formData.get('email');

  //   const isAuthorized = await authorizeUser(email as string);
  //   const hasCart = await getCart();

  //   if (isAuthorized && hasCart) {
  //     router.push('/portal');
  //   }
  // }

  return (
    <div className="grid min-h-dvh xl:grid-cols-[auto_minmax(1200px,1fr)]">
      <div className="flex flex-col gap-y-16 bg-login-page bg-cover bg-center p-4 md:p-16">
        <div className="flex flex-wrap items-center justify-between gap-4">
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
          <h1 className="text-2xl font-thin md:text-5xl">PORTAL</h1>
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
          <h1 className="mb-4 border-b border-slate-700 pb-8 text-2xl font-thin uppercase md:text-4xl">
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
