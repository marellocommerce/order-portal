'use server';

import { TAGS } from 'lib/constants';
import { addToCart, createCart, deleteCart, updateCurrentSelectedCart } from 'lib/marello';
// import { addToCart, createCart, getCart, removeFromCart, updateCart } from 'lib/marello';
import { revalidateTag } from 'next/cache';
import { cookies } from 'next/headers';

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

export async function setCurrentCart(prevState: any, cartId: string) {
  if (!cartId) {
    return 'Missing cart ID';
  }

  try {
    const cart = await updateCurrentSelectedCart(cartId);
  } catch (e) {
    return 'Error setting current cart';
  }
}

export async function addItem(prevState: any, productId: string) {
  let cartCookie = cookies().get('cart')?.value;
  let cartId = cartCookie ? JSON.parse(cartCookie).cartId : null;

  if (!cartId) {
    return 'Missing cart ID';
  }

  try {
    await addToCart({ cartId, productId, quantity: 1 });
  } catch (e) {
    return 'Error adding item to cart';
  }
}

export async function removeItem(prevState: any, lineId: string) {
  const cartId = cookies().get('cartId')?.value;

  if (!cartId) {
    return 'Missing cart ID';
  }

  // try {
  //   await removeFromCart(cartId, [lineId]);
  //   revalidateTag(TAGS.cart);
  // } catch (e) {
  //   return 'Error removing item from cart';
  // }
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
