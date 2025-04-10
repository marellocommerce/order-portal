import { getTicketCategories } from 'lib/marello';
import UploadFileForm from './upload-file-form';
import QuickOrderForm from './quick-order-form';
import { TicketCategory } from 'lib/marello/types';

export default async function QuickOrder() {
  const ticketCategories: TicketCategory[] = await getTicketCategories();

  return (
    <div className="mx-auto max-w-screen-2xl py-16">
      <h1 className="mb-4 border-b border-slate-700 pb-8 text-4xl font-thin uppercase">
        Quick Order
      </h1>
      <div className="grid grid-cols-2 py-8">
        <QuickOrderForm />
        <UploadFileForm />
      </div>
    </div>
  );
}
