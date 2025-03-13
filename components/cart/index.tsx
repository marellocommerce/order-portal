import { getCart } from 'lib/marello';
import { cookies } from 'next/headers';
import CartModal from './modal';

export default async function Cart() {
  const cart = cookies().get('cart')?.value;

  if (!cart) {
    return null;
  }

  return <CartModal cart={cart} />;
}
