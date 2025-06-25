import clsx from 'clsx';
import { getShipmentsWidget } from 'lib/marello';
import Card from './card';

export default async function ShipmentsWidget() {
  const shipments = await getShipmentsWidget();

  return <Card items={shipments} />;
}
