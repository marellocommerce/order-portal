import clsx from 'clsx';
import { getCartsForCustomer } from 'lib/marello';
import Card from './card';

export default async function ShipmentsWidget() {
  const shipments = [
    {
      id: '1',
      label: '923859232',
      date: '2024-06-04',
      track_and_trace: '3SDOFS2346669'
    },
    {
      id: '2',
      label: '923859234',
      date: '2024-07-20',
      track_and_trace: '3SDOFS2346987'
    }
  ];

  return <Card items={shipments} />;
}
