import CartModal from './modal';

export default function Cart({ cart }: { cart: any }) {
  if (!cart) {
    return null;
  }

  return <CartModal cart={cart} />;
}
