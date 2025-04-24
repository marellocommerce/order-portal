import clsx from 'clsx';
import { getCartsForCustomer } from 'lib/marello';
import Card from './card';

export default async function ShoppingListsWidget() {
  const shoppingLists = await getCartsForCustomer();

  if (!shoppingLists || shoppingLists.length === 0) {
    return null;
  }

  return <Card items={shoppingLists} />;
}
