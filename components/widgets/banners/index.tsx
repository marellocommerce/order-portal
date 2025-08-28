import clsx from 'clsx';
import { getBannersWidget } from 'lib/marello';
import Card from './card';

export default async function BannersWidget() {
  const banners = await getBannersWidget();

  if (!banners || banners.length === 0) {
    return null;
  }

  return <Card items={banners ? banners : ''} />;
}
