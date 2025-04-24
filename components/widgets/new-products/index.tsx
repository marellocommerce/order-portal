import clsx from 'clsx';
import { getCollectionProducts, getCustomerData } from 'lib/marello';
import Card from './card';

export default async function NewProductsWidget() {
  const newProductsCollection = await getCollectionProducts({
    collection: '17',
    page: 1,
    pageSize: 5
  });

  const customerData = await getCustomerData();
  const discountPercentage = customerData ? JSON.parse(customerData).discountPercentage : 0;

  const { products } = newProductsCollection;

  return <Card items={products} discount={discountPercentage} />;
}
