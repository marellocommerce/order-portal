import type { Metadata } from 'next';

import Prose from 'components/prose';
import { getSalesChannelData } from 'lib/marello';
import { notFound } from 'next/navigation';

export const runtime = 'edge';

export default async function Page(props: { params: Promise<{ page: string }> }) {
  const params = await props.params;
  const salesChannelData = await getSalesChannelData();
  const { portal_configuration } = salesChannelData || {};
  const { content_setup } = portal_configuration || {};
  const { pages } = content_setup || {};

  const formattedPage = params.page.replace(/-/g, '_');
  const pageEnabled = pages[formattedPage];

  if (!pageEnabled) return notFound();

  const page = salesChannelData[`portal_page_${formattedPage}`];

  if (!page) return notFound();

  return <Prose className="mb-8" html={page as string} />;
}
