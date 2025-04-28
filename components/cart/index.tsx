import { cookies } from 'next/headers';
import CartModal from './modal';

export default async function Cart({ cart }: { cart: any }) {
  if (!cart) {
    return null;
  }

  return <CartModal cart={cart} />;
}
