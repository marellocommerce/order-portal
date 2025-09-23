import {
  addToCart,
  createCart,
  deleteCart,
  removeFromCart,
  updateCart,
  editCartItem,
  getLocale,
  createOrder
} from 'lib/marello';

import { Cart, ProductToAdd } from 'lib/marello/types';
import { getServerIntl } from 'utils/getServerIntl';

export async function createNewCart(prevState: any, formData: FormData) {
  const cartName = formData.get('cart-name') as string;
  const locale = await getLocale();
  const intl = await getServerIntl(locale);

  if (!cartName) {
    return {
      success: false,
      message: intl.formatMessage({
        id: 'shoppingList.actions.messages.error.missingName',
        defaultMessage: 'Missing shopping list name'
      }),
      id: '',
      label: ''
    };
  }

  try {
    const cartId = await createCart(cartName);
    return {
      success: true,
      message: intl.formatMessage({
        id: 'shoppingList.actions.messages.success.created',
        defaultMessage: 'Shopping list created successfully'
      }),
      id: cartId,
      label: cartName
    };
  } catch (e) {
    return {
      success: false,
      message: intl.formatMessage({
        id: 'shoppingList.actions.messages.error.create',
        defaultMessage: 'Error creating shopping list'
      }),
      id: '',
      label: ''
    };
  }
}

export async function removeCart(prevState: any, cartId: string) {
  const locale = await getLocale();
  const intl = await getServerIntl(locale);

  if (!cartId) {
    return {
      success: false,
      message: intl.formatMessage({
        id: 'shoppingList.actions.messages.error.missingId',
        defaultMessage: 'Missing shopping list ID'
      })
    };
  }

  try {
    await deleteCart(cartId);

    return {
      success: true,
      message: intl.formatMessage({
        id: 'shoppingList.actions.messages.success.removed',
        defaultMessage: 'Shopping list removed successfully'
      })
    };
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
  const locale = await getLocale();
  const intl = await getServerIntl(locale);

  if (!cartName) {
    return {
      success: false,
      message: intl.formatMessage({
        id: 'shoppingList.actions.messages.error.missingName',
        defaultMessage: 'Missing shopping list name'
      }),
      label: ''
    };
  }

  if (cartName === label) {
    return {
      success: false,
      message: intl.formatMessage({
        id: 'shoppingList.actions.messages.error.sameName',
        defaultMessage: 'Shopping list name is the same as the current one'
      }),
      label: ''
    };
  }

  try {
    await updateCart(id, cartName, current, totalQuantity);
    return {
      success: true,
      message: intl.formatMessage({
        id: 'shoppingList.actions.messages.success.updated',
        defaultMessage: 'Shopping list updated successfully'
      }),
      label: cartName
    };
  } catch (e) {
    return {
      success: false,
      message: intl.formatMessage({
        id: 'shoppingList.actions.messages.error.update',
        defaultMessage: 'Error updating shopping list'
      }),
      label: ''
    };
  }
}

export async function setCurrentCart(prevState: any, cart: Cart) {
  const { id, label, totalQuantity } = cart;
  const locale = await getLocale();
  const intl = await getServerIntl(locale);

  if (!id) {
    return {
      success: false,
      message: intl.formatMessage({
        id: 'shoppingList.actions.messages.error.missingId',
        defaultMessage: 'Missing shopping list ID'
      })
    };
  }

  try {
    await updateCart(id, label, true, totalQuantity.toString());
    return {
      success: true,
      message: intl.formatMessage({
        id: 'shoppingList.actions.messages.success.setCurrent',
        defaultMessage: 'Shopping list successfully set as current'
      })
    };
  } catch (e) {
    return {
      success: false,
      message: intl.formatMessage({
        id: 'shoppingList.actions.messages.error.setCurrent',
        defaultMessage: 'Error setting shopping list as current'
      })
    };
  }
}

export async function addItem(prevState: any, productsToAdd: ProductToAdd[]) {
  const locale = await getLocale();
  const intl = await getServerIntl(locale);

  try {
    await addToCart({ productsToAdd });
    const productCount = productsToAdd.length;
    return {
      success: true,
      message: intl.formatMessage(
        {
          id: 'shoppingList.actions.messages.success.addedProducts',
          defaultMessage: `{count, plural, =0 {No products added} one {# product added} other {# products added}}`
        },
        { count: productCount }
      )
    };
  } catch (e) {
    return { success: false, message: (e as Error).message };
  }
}

export async function removeItem(prevState: any, formData: FormData) {
  const cartId = formData.get('cartId') as string;
  const lineId = formData.get('lineId') as string;
  const locale = await getLocale();
  const intl = await getServerIntl(locale);

  if (!cartId) {
    return intl.formatMessage({
      id: 'shoppingList.actions.messages.error.cartId',
      defaultMessage: 'Missing cart ID'
    });
  }

  if (!lineId) {
    return intl.formatMessage({
      id: 'shoppingList.actions.messages.error.itemId',
      defaultMessage: 'Missing item ID'
    });
  }

  try {
    await removeFromCart(lineId);
    return intl.formatMessage({
      id: 'shoppingList.actions.messages.success.removeItem',
      defaultMessage: 'Item successfully removed from shopping list'
    });
  } catch (e) {
    return intl.formatMessage({
      id: 'shoppingList.actions.messages.error.removeItem',
      defaultMessage: 'Error removing item from shopping list'
    });
  }
}

export async function editItemQuantity(prevState: any, formData: FormData) {
  const cartId = formData.get('cartId') as string;
  const lineId = formData.get('lineId') as string;
  const quantity = formData.get('quantity') as string;
  const locale = await getLocale();
  const intl = await getServerIntl(locale);

  if (!cartId) {
    return {
      success: false,
      message: intl.formatMessage({
        id: 'shoppingList.actions.messages.error.cartId',
        defaultMessage: 'Missing cart ID'
      })
    };
  }

  if (!lineId) {
    return {
      success: false,
      message: intl.formatMessage({
        id: 'shoppingList.actions.messages.error.itemId',
        defaultMessage: 'Missing item ID'
      })
    };
  }

  try {
    await editCartItem(lineId, quantity);
    return {
      success: true,
      message: intl.formatMessage({
        id: 'shoppingList.actions.messages.success.quantity',
        defaultMessage: 'Item quantity updated successfully'
      })
    };
  } catch (e) {
    return {
      success: false,
      message: intl.formatMessage({
        id: 'shoppingList.actions.messages.error.quantity',
        defaultMessage: 'Error updating item quantity'
      })
    };
  }
}

export async function createNewOrder(prevState: any, formData: FormData) {
  const shoppingListId = formData.get('shoppingListId') as string;
  const shippingAddress = formData.get('shipping-address') as string;
  const shippingDate = formData.get('shipping-date') as string;
  const poNumber = formData.get('po-number') as string;
  const orderNote = formData.get('order-note') as string;
  const locale = await getLocale();
  const intl = await getServerIntl(locale);

  if (!shippingAddress) {
    return {
      success: false,
      message: intl.formatMessage({
        id: 'shoppingList.actions.messages.error.missingAddress',
        defaultMessage: 'Missing shipping address'
      })
    };
  }

  try {
    await createOrder({ shoppingListId, shippingAddress, shippingDate, poNumber, orderNote });
    return {
      success: true,
      message: intl.formatMessage({
        id: 'shoppingList.actions.messages.success.order',
        defaultMessage: 'Order placed successfully'
      })
    };
  } catch (e) {
    return {
      success: false,
      message: intl.formatMessage({
        id: 'shoppingList.actions.messages.error.order',
        defaultMessage: 'Error placing order'
      })
    };
  }
}
