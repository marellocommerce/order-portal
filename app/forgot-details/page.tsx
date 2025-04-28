'use client';

import { useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { ChevronLeftIcon } from 'lucide-react';

export default function ForgotDetailsPage() {
  const router = useRouter();

  return (
    <div className="grid min-h-dvh md:grid-cols-[auto_600px]">
      <div className="hidden flex-col gap-y-16 bg-login-page bg-cover p-16 md:flex">
        <div className="flex items-center justify-between">
          <Image
            src="/images/placeholder-logo-black.png"
            alt={'Login image'}
            width={0}
            height={0}
            sizes="100vw"
            // style={{ width: '100%', height: 'auto' }} // optional
            className="max-h-12 w-auto"
            priority
          />
          <h1 className="text-5xl font-thin">PORTAL</h1>
        </div>
        <div className="flex flex-col text-2xl">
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
          <h1 className="mb-4 pb-8 text-4xl font-thin uppercase">Forgot details</h1>
        </div>
      </div>
    </div>
  );
}
