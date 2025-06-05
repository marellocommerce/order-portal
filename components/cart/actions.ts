'use server';

import { TAGS } from 'lib/constants';
import {
  addToCart,
  createCart,
  deleteCart,
  removeFromCart,
  updateCart,
  editCartItem,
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
    return { success: false, message: 'Missing cart name', id: '', label: '' };
  }

  try {
    const cartId = await createCart(cartName);
    return { success: true, message: 'Cart successfully created', id: cartId, label: cartName };
  } catch (e) {
    return { success: false, message: 'Error creating cart', id: '', label: '' };
  }
}

export async function removeCart(prevState: any, cartId: string) {
  if (!cartId) {
    return { success: false, message: 'Missing cart ID' };
  }

  try {
    const cart = await deleteCart(cartId);
    return { success: true, message: 'Cart successfully removed' };
  } catch (e) {
    return { success: false, message: 'Error removing cart' };
  }
}

export async function editCart(prevState: any, formData: FormData) {
  const id = formData.get('cart-id') as string;
  const label = formData.get('cart-label') as string;
  const current = formData.get('cart-current') === 'true';
  const totalQuantity = formData.get('cart-total-quantity') as string;
  const cartName = formData.get('cart-new-label') as string;

  if (!cartName) {
    return { success: false, message: 'Missing cart name', label: '' };
  }

  if (cartName === label) {
    return { success: false, message: 'Cart name is the same', label: '' };
  }

  try {
    await updateCart(id, cartName, current, totalQuantity);
    return { success: true, message: 'Cart successfully updated', label: cartName };
  } catch (e) {
    return { success: false, message: 'Error updating cart', label: '' };
  }
}

export async function setCurrentCart(prevState: any, cart: Cart) {
  const { id, label, totalQuantity } = cart;

  if (!id) {
    return { success: false, message: 'Missing cart ID' };
  }

  try {
    const cart = await updateCart(id, label, true, totalQuantity.toString());
    return { success: true, message: 'Cart set as current' };
  } catch (e) {
    return { success: false, message: 'Error setting current cart' };
  }
}

export async function addItem(prevState: any, productsToAdd: ProductToAdd[]) {
  try {
    await addToCart({ productsToAdd });
    const productCount = productsToAdd.length;
    return { success: true, message: `${productCount} product(s) added successfully` };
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

export async function editItemQuantity(prevState: any, formData: FormData) {
  const cartId = formData.get('cartId') as string;
  const lineId = formData.get('lineId') as string;
  const quantity = formData.get('quantity') as string;

  if (!cartId) {
    return { success: false, message: 'Missing cart ID' };
  }

  if (!lineId) {
    return { success: false, message: 'Missing item ID' };
  }

  try {
    await editCartItem(lineId, quantity);
    return { success: true, message: 'Item quantity updated successfully' };
  } catch (e) {
    return { success: false, message: 'Error updating item quantity' };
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
    return { success: true, message: 'Order created successfully' };
  } catch (e) {
    return { success: false, message: 'Error creating order' };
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
