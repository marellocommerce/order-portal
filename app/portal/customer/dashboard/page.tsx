import OrdersWidget from 'components/widgets/orders';
import ShoppingListsWidget from 'components/widgets/shopping-lists';
import InvoicesWidget from 'components/widgets/invoices';

export const metadata = {
  title: 'Dashboard'
};

export default async function Dashboard() {
  return (
    <>
      <h1 className="mb-4 border-b border-slate-700 pb-4 text-2xl uppercase md:mb-8 md:text-3xl">
        Dashboard
      </h1>
      <div className="grid items-start gap-4 md:grid-cols-2 md:gap-8">
        <div className="flex flex-col gap-y-4 md:gap-y-8">
          <OrdersWidget />
          <InvoicesWidget />
        </div>
        <div className="flex flex-col gap-y-4 md:gap-y-8">
          <ShoppingListsWidget />
        </div>
      </div>
    </>
  );
}
