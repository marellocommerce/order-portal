import OrdersWidget from 'components/widgets/orders';
import ShoppingListsWidget from 'components/widgets/shopping-lists';

export default async function Dashboard() {
  return (
    <>
      <h1 className="mb-8 border-b border-slate-700 pb-4 text-2xl font-thin uppercase md:text-3xl">
        Dashboard
      </h1>
      <div className="grid items-start gap-8 md:grid-cols-2">
        <OrdersWidget />
        <ShoppingListsWidget />
      </div>
    </>
  );
}
