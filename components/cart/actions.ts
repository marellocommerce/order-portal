'use server';

import { TAGS } from 'lib/constants';
import {
  addToCart,
  createCart,
  deleteCart,
  removeFromCart,
  updateCart,
  getCartDetails,
  createOrder
} from 'lib/marello';
// import { addToCart, createCart, getCart, removeFromCart, updateCart } from 'lib/marello';
import { revalidateTag } from 'next/cache';
import { cookies } from 'next/headers';
import { Cart, Product, ProductToAdd } from 'lib/marello/types';

export async function createNewCart(prevState: any, formData: FormData) {
  const cartName = formData.get('cart-name') as string;

  if (!cartName) {
    return 'Missing cart name';
  }

  try {
    const cart = await createCart(cartName);
  } catch (e) {
    return 'Error creating cart';
  }
}

export async function removeCart(prevState: any, cartId: string) {
  if (!cartId) {
    return 'Missing cart ID';
  }

  try {
    const cart = await deleteCart(cartId);
  } catch (e) {
    return 'Error removing cart';
  }
}

export async function editCart(prevState: any, formData: FormData) {
  const id = formData.get('cart-id') as string;
  const label = formData.get('cart-label') as string;
  const current = formData.get('cart-current') === 'true';

  const cartName = formData.get('cart-new-label') as string;

  if (!cartName) {
    return 'Missing cart name';
  }

  if (cartName === label) {
    return 'Cart name is the same';
  }

  try {
    await updateCart(id, cartName, current);
  } catch (e) {
    return 'Error updating cart';
  }
}

export async function setCurrentCart(prevState: any, cart: Cart) {
  const { id, label } = cart;

  if (!id) {
    return 'Missing cart ID';
  }

  try {
    const cart = await updateCart(id, label, true);
  } catch (e) {
    return 'Error setting current cart';
  }
}

export async function addItem(prevState: any, productsToAdd: ProductToAdd[]) {
  let cartCookie = cookies().get('cart')?.value;
  let cartId = cartCookie ? JSON.parse(cartCookie).cartId : null;

  if (!cartId) {
    return { success: false, message: 'Missing cart ID' };
  }

  try {
    await addToCart({ cartId, productsToAdd });

    return { success: true, message: 'Item added to cart' };
  } catch (e) {
    return { success: false, message: (e as Error).message };
  }
}

export async function removeItem(prevState: any, formData: FormData) {
  const cartId = formData.get('cartId') as string;
  const lineId = formData.get('lineId') as string;

  if (!cartId) {
    return 'Missing cart ID';
  }

  if (!lineId) {
    return 'Missing item ID';
  }

  try {
    await removeFromCart(lineId);
    return 'Item removed from cart';
  } catch (e) {
    return 'Error removing item from cart';
  }
}

export async function createNewOrder(prevState: any, formData: FormData) {
  const items = JSON.parse(formData.get('items') as string);
  const shippingAddress = formData.get('shipping-address') as string;
  const shippingDate = formData.get('shipping-date') as string;
  const poNumber = formData.get('po-number') as string;
  const orderNote = formData.get('order-note') as string;

  try {
    await createOrder({ items, shippingAddress, shippingDate, poNumber, orderNote });
    return 'Item removed from cart';
  } catch (e) {
    return 'Error removing item from cart';
  }
}

export async function updateItemQuantity(
  prevState: any,
  payload: {
    lineId: string;
    variantId: string;
    quantity: number;
  }
) {
  const cartId = cookies().get('cartId')?.value;

  if (!cartId) {
    return 'Missing cart ID';
  }

  const { lineId, variantId, quantity } = payload;

  // try {
  //   if (quantity === 0) {
  //     await removeFromCart(cartId, [lineId]);
  //     revalidateTag(TAGS.cart);
  //     return;
  //   }

  //   await updateCart(cartId, [
  //     {
  //       id: lineId,
  //       merchandiseId: variantId,
  //       quantity
  //     }
  //   ]);
  //   revalidateTag(TAGS.cart);
  // } catch (e) {
  //   return 'Error updating item quantity';
  // }
}
