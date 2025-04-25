import UploadFileForm from './upload-file-form';
import QuickOrderForm from './quick-order-form';

export default async function QuickOrder() {
  return (
    <div className="mx-auto max-w-screen-2xl px-4 py-8 md:py-16">
      <h1 className="mb-4 border-b border-slate-700 pb-8 text-4xl font-thin uppercase">
        Quick Order
      </h1>
      <div className="grid gap-y-4 md:py-8 lg:grid-cols-2">
        <QuickOrderForm />
        <UploadFileForm />
      </div>
    </div>
  );
}
