import type { Metadata } from 'next';

import Prose from 'components/prose';
import { notFound } from 'next/navigation';

export const runtime = 'edge';

export default async function Info() {
  return (
    <>
      <h1 className="mb-8 text-5xl font-bold">Account information</h1>
    </>
  );
}
