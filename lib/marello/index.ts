'use server';

import { headers } from 'next/headers';
import { NextRequest, NextResponse } from 'next/server';
import { revalidateTag } from 'next/cache';
import { TAGS } from 'lib/constants';
import {
  Cart,
  Product,
  CartItem,
  ProductToAdd,
  CartItemResponse,
  CartItemSuccess,
  CartItemError,
  MenuItem
} from './types';
import { cookies } from 'next/headers';
import { title } from 'process';

const domain = process.env.MARELLO_STORE_DOMAIN;
const apiEndpoint = `${domain}/api`;
const saleschannel = process.env.MARELLO_SALES_CHANNEL;

const getAuthToken = async () => {
  const cookie = await (await cookies()).get('marello_token');

  if (!cookie) {
    const tokenResponse = await fetch(`${process.env.MARELLO_STORE_DOMAIN}/oauth2-token`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        grant_type: 'client_credentials',
        client_id: process.env.MARELLO_STOREFRONT_CLIENT_ID,
        client_secret: process.env.MARELLO_STOREFRONT_CLIENT_SECRET
      })
    });

    if (!tokenResponse.ok) {
      return NextResponse.json({ error: 'Failed to fetch token' }, { status: 401 });
    }

    const { access_token, expires_in } = await tokenResponse.json();

    // Create response object
    const response = NextResponse.json({ access_token, expires_in });

    // Set token as a **secure, HTTP-only cookie**
    response.cookies.set('marello_token', access_token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production', // Only secure in production
      path: '/',
      maxAge: expires_in - 60 // Expire slightly before actual expiration
    });

    return access_token;
  }

  return cookie ? cookie.value : null;
};

export async function getCart() {
  const cookie = await (await cookies()).get('cart');

  return cookie ? cookie.value : null;
}

export async function getCustomerData() {
  const cookie = await (await cookies()).get('customer_auth');

  return cookie ? cookie.value : null;
}

export async function getCustomerDetails(email: string) {
  const token = await getAuthToken();

  if (!token) {
    return null;
  }

  const res = await fetch(
    `${apiEndpoint}/marellocustomers/${email}?fields[marellocustomers]=namePrefix,firstName,lastName,emailLowercase,company,localization&include=localization`,
    {
      method: 'GET',
      headers: {
        'Content-Type': 'application/vnd.api+json',
        Authorization: `Bearer ${token}`
      }
    }
  );

  if (!res.ok) {
    return null;
  }

  const data = await res.json();

  if (!data || !data.data) {
    return null;
  }

  const customerData = data.data.attributes;
  const localeData = data.included?.find((item: any) => item.type === 'localizations');
  return {
    ...customerData,
    companyId: data?.data?.relationships?.company?.data?.id || '',
    localization: localeData ? localeData.attributes.formattingCode : ''
  };
}

export const editCustomerLanguage = async (langId: string, langCode: string) => {
  const token = await getAuthToken();

  if (!token) {
    return null;
  }

  const customerData = await getCustomerData();
  const email = customerData ? JSON.parse(customerData).emailLowercase : '';

  if (!email) {
    return null;
  }

  const res = await fetch(`${apiEndpoint}/marellocustomers/${email}`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/vnd.api+json',
      Authorization: `Bearer ${token}`
    },
    body: JSON.stringify({
      data: {
        type: 'marellocustomers',
        id: email,
        attributes: {
          localization: langId
        },
        relationships: {
          localization: {
            data: {
              type: 'localizations',
              id: langId
            }
          }
        }
      }
    })
  });

  if (!res.ok) {
    throw new Error('Failed to update customer language');
  }

  (await cookies()).set('NEXT_LOCALE', langCode, {
    maxAge: 24 * 60 * 60,
    httpOnly: true
  });
};

export async function getLocalizations() {
  const token = await getAuthToken();

  if (!token) {
    return [];
  }

  const res = await fetch(`${apiEndpoint}/localizations`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/vnd.api+json',
      Authorization: `Bearer ${token}`
    }
  });

  if (!res.ok) {
    return [];
  }

  const data = await res.json();

  return (
    data?.data?.map((localization: any) => {
      return {
        id: localization.id,
        ...localization.attributes
      };
    }) || []
  );
}

export async function getLocale() {
  const cookie = await (await cookies()).get('NEXT_LOCALE');

  if (cookie) {
    const formattedValue = cookie.value.split('_')[0]; // Extract the language code (e.g., 'en' from 'en_US')
    return formattedValue;
  }

  const salesChannelData = await getSalesChannelDetails();
  const localeData = salesChannelData?.locale;

  if (localeData) {
    const localeRaw = localeData.split('_')[0]; // Extract the language code (e.g., 'en' from 'en_US')
    return localeRaw;
  }

  // Default to 'en' if no locale is set
  return 'en';
}

export async function authorizeUser(email: string, password: string) {
  const token = await getAuthToken();

  if (!token) {
    return { error: true, status: 401 };
  }

  //First check if user password is correct
  const res = await fetch(`${apiEndpoint}/marelloapicustomers`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/vnd.api+json',
      'X-Marello-Portal-Signature': 'signature',
      'X-Marello-Portal-Client': process.env.MARELLO_STOREFRONT_CLIENT_ID
        ? process.env.MARELLO_STOREFRONT_CLIENT_ID
        : ''
    },
    body: JSON.stringify({
      meta: {
        user: email,
        password: password
      }
    })
  });

  if (!res.ok) {
    return { error: true, status: res.status };
  }

  const userRes = await fetch(
    `${apiEndpoint}/marellocustomers/${email}?fields[marellocompanies]=name,discountPercentage&include=company,localization`,
    {
      method: 'GET',
      headers: {
        'Content-Type': 'application/vnd.api+json',
        Authorization: `Bearer ${token}`
      }
    }
  );

  if (!userRes.ok) {
    return { error: true, status: userRes.status };
  }

  const data = await userRes.json();

  if (userRes.ok) {
    const customerData = data?.data?.attributes;
    const customerEmail = data?.data?.id.toLowerCase();
    const companyData = data?.included?.find((item: any) => item.type === 'marellocompanies');
    const localeData = data?.included?.find((item: any) => item.type === 'localizations');
    const locale = localeData ? localeData.attributes.formattingCode : 'en_US'; // Default to 'en_US' if no locale is set
    const redirectTo = (await cookies()).get('redirectTo')?.value || '/portal';

    const companyName = companyData ? companyData?.attributes?.name : '';
    const companyId = companyData ? companyData.id : '';
    const customerDiscount = companyData ? companyData.attributes?.discountPercentage : 0;
    const customerGroup = data?.data?.relationships?.customerGroup?.data?.id || null;

    (await cookies()).set('NEXT_LOCALE', locale, {
      maxAge: 24 * 60 * 60,
      httpOnly: true
    });

    (await cookies()).set(
      'customer_auth',
      JSON.stringify({
        ...customerData,
        localizationId: localeData ? localeData.id : null,
        customerGroup: customerGroup,
        company: companyName,
        companyId: companyId,
        discountPercentage: customerDiscount,
        emailLowercase: customerData?.emailLowercase ? customerData.emailLowercase : customerEmail
      }),
      {
        maxAge: 24 * 60 * 60,
        httpOnly: true
      }
    );
    return { error: false, status: res.status, redirectTo: redirectTo };
  } else {
    return { error: true, status: res.status };
  }
}

export async function getMegaMenu() {
  const token = await getAuthToken();

  if (!token) {
    return {
      id: '',
      menuCode: '',
      menuName: '',
      appearance: '',
      items: []
    };
  }

  const salesChannelRes = await fetch(
    `${apiEndpoint}/marellosaleschannels/${saleschannel}?fields[marellosaleschannels]=portal_configuration`,
    {
      method: 'GET',
      headers: {
        'Content-Type': 'application/vnd.api+json',
        Authorization: `Bearer ${token}`
      }
    }
  );

  const salesChannelData = await salesChannelRes.json();
  const currentLanguage = (await cookies()).get('NEXT_LOCALE')?.value || 'en_US';

  if (!salesChannelRes.ok || !salesChannelData?.data?.attributes?.portal_configuration) {
    return {
      id: '',
      menuCode: '',
      menuName: '',
      appearance: '',
      items: []
    };
  }

  const frontendMenuId =
    salesChannelData.data.attributes.portal_configuration.general?.frontend_menu?.id || '';

  if (!frontendMenuId) {
    return {
      id: '',
      menuCode: '',
      menuName: '',
      appearance: '',
      items: []
    };
  }

  const res = await fetch(
    `${apiEndpoint}/marellofrontendmenus/${frontendMenuId}?filter[locale]=${currentLanguage}`,
    {
      method: 'GET',
      headers: {
        'Content-Type': 'application/vnd.api+json',
        Authorization: `Bearer ${token}`
      }
    }
  );

  if (!res.ok) {
    return {
      id: '',
      menuCode: '',
      menuName: '',
      appearance: '',
      items: []
    };
  }
  const data = await res.json();

  if (!data || !data.data) {
    return {
      id: '',
      menuCode: '',
      menuName: '',
      appearance: '',
      items: []
    };
  }

  const menuData = data.data;

  return {
    id: menuData.id,
    menuCode: menuData.attributes.menuCode || '',
    menuName: menuData.attributes.menuName || '',
    appearance: menuData.relationships.appearance?.data?.id || '',
    items: buildMenuTree(menuData.attributes.items || [])
  };
}

function buildMenuTree(items: MenuItem[]): MenuItem[] {
  const lookup: { [key: string]: MenuItem } = {};
  const rootItems: MenuItem[] = [];

  // Initialize lookup map
  for (const item of items) {
    lookup[item.key] = { ...item, children: [] };
  }

  // Build tree
  for (const item of items) {
    if (item.parent) {
      const parent = lookup[item.parent];
      if (parent) {
        parent.children!.push(lookup[item.key]!);
      } else {
        console.warn(`Parent with key "${item.parent}" not found for item "${item.key}"`);
      }
    } else {
      rootItems.push(lookup[item.key]!);
    }
  }

  // Sort children by priority
  const sortByPriority = (a: MenuItem, b: MenuItem) => a.priority - b.priority;

  function sortTree(items: MenuItem[]) {
    items.sort(sortByPriority);
    for (const item of items) {
      if (item.children && item.children.length > 0) {
        sortTree(item.children);
      }
    }
  }

  sortTree(rootItems);

  return rootItems;
}

export async function getSalesChannelData() {
  const token = await getAuthToken();

  if (!token) {
    return null;
  }

  const res = await fetch(`${apiEndpoint}/marellosaleschannels/${saleschannel}`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/vnd.api+json',
      Authorization: `Bearer ${token}`
    }
  });

  if (!res.ok) {
    return null;
  }

  const data = await res.json();

  if (!data || !data.data) {
    return null;
  }

  const localization = data.included?.find(
    (item: any) =>
      item.type === 'localizations' && item.id === data.data.relationships.localization.data.id
  );

  return {
    ...data.data.attributes,
    organization: data?.data?.relationships?.organization?.data?.id,
    localizationId: localization?.id ? localization.id : null,
    locale: localization?.attributes?.formattingCode ? localization.attributes.formattingCode : null
  };
}

export async function getSalesChannelDetails() {
  const cookie = await (await cookies()).get('sales_channel_details');
  const salesChannelData = cookie ? JSON.parse(cookie.value) : await getSalesChannelData();

  return salesChannelData;
}

export async function getBarcodeProductExists(barcode: string) {
  const token = await getAuthToken();
  if (!token) {
    return null;
  }

  const res = await fetch(
    `${apiEndpoint}/marelloproducts?filter[barcode]=${barcode}&filter[saleschannels]=${saleschannel}&fields[marelloproducts]=id,denormalizedDefaultName&page[number]=1&page[size]=1&sort=id`,
    {
      method: 'GET',
      headers: {
        'Content-Type': 'application/vnd.api+json',
        Authorization: `Bearer ${token}`
      }
    }
  );

  const productDataJSON = await res.json();
  const productData = productDataJSON?.data;
  const productExists = productData && productData.length > 0;

  if (!productExists) {
    return null;
  }

  return {
    id: productData[0].id,
    name: productData[0]?.attributes?.denormalizedDefaultName
  };
}

export async function getCartsForCustomer() {
  const token = await getAuthToken();

  if (!token) {
    return [];
  }
  const customerData = await getCustomerData();
  const email = customerData ? JSON.parse(customerData).emailLowercase : '';

  if (!email) {
    return [];
  }

  const res = await fetch(
    `${apiEndpoint}/marelloshoppinglists?filter[customer]=${encodeURIComponent(email)}&page[number]=1&page[size]=100&sort=id`,
    {
      method: 'GET',
      headers: {
        'Content-Type': 'application/vnd.api+json',
        Authorization: `Bearer ${token}`
      }
    }
  );

  if (!res.ok) {
    throw new Error('Failed to fetch carts for customer');
  }

  const cartsRes = await res.json();

  const carts: Cart[] = cartsRes.data.map((cart: any) => ({
    id: cart.id,
    ...cart.attributes
  }));

  return carts;
}

export async function getCartDetails(cartId: string) {
  const token = await getAuthToken();

  if (!token) {
    return null;
  }

  const res = await fetch(
    `${apiEndpoint}/marelloshoppinglists/${cartId}?fields[marelloshoppinglistitems]=product,quantity,productName,productSku&include=items`,
    {
      method: 'GET',
      headers: {
        'Content-Type': 'application/vnd.api+json',
        Authorization: `Bearer ${token}`
      }
    }
  );

  if (!res.ok) {
    return null;
  }

  const cart = await res.json();
  const cartAttributes = cart?.data?.attributes;

  const cartItems = cart?.included?.filter(
    (item: CartItem) => item.type === 'marelloshoppinglistitems'
  );

  return {
    ...cartAttributes,
    items: cartItems ? cartItems : []
  };
}

export async function getCartItems(cartItems: CartItem[]) {
  const token = await getAuthToken();

  if (!token) {
    return [];
  }

  const cartItemsProducts = cartItems?.map((cartItem: CartItem) => {
    const product = cartItem?.relationships?.product?.data;
    return product ? product.id : null;
  });

  if (!cartItemsProducts || cartItemsProducts.length === 0) {
    return [];
  }

  const cartItemsAmount = cartItemsProducts.length;
  const salesChannelData = await getSalesChannelDetails();
  const organization = salesChannelData?.organization;

  const productRes = await fetch(
    `${apiEndpoint}/marellofrontendproducts?filter[id]=${cartItemsProducts}&filter[organization]=${organization}&filter[saleschannels]=${saleschannel}&fields[marellofrontendproducts]=frontendData&page[number]=1&page[size]=${cartItemsAmount}&sort=id`,
    {
      method: 'GET',
      headers: {
        'Content-Type': 'application/vnd.api+json',
        Authorization: `Bearer ${token}`
      }
    }
  );

  const productResData = await productRes.json();

  const cartItemsWithMappedAttributes = cartItems?.map((cartItem: CartItem) => {
    const product = productResData.data.find(
      (product: Product) => product.id === cartItem.relationships.product.data.id
    );

    if (
      product?.attributes?.frontendData?.image.media_url &&
      product?.attributes?.frontendData?.image.media_url.startsWith('/media')
    ) {
      product.attributes.frontendData.image.media_url = `${domain}${product.attributes.frontendData.image.media_url}`;
    }

    return {
      ...cartItem,
      productData: product?.attributes.frontendData ? product.attributes.frontendData : null
    };
  });

  return cartItemsWithMappedAttributes ? cartItemsWithMappedAttributes : [];
}

export async function createCart(cartName: string) {
  const token = await getAuthToken();

  if (!token) {
    return '';
  }

  const customerData = await getCustomerData();
  const email = customerData ? JSON.parse(customerData).emailLowercase : '';

  if (!email) {
    return '';
  }

  const currentCartCookie = (await cookies()).get('cart')?.value;
  const currentCartData = currentCartCookie ? JSON.parse(currentCartCookie) : null;
  const salesChannelDetails = await getSalesChannelDetails();

  const res = await fetch(`${apiEndpoint}/marelloshoppinglists`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/vnd.api+json',
      Authorization: `Bearer ${token}`
    },
    body: JSON.stringify({
      data: {
        type: 'marelloshoppinglists',
        attributes: {
          currency: salesChannelDetails?.currency || 'EUR',
          current: currentCartData ? 0 : 1,
          label: cartName ? cartName : 'Shopping List'
        },
        relationships: {
          customer: {
            data: {
              type: 'marellocustomers',
              id: email
            }
          },
          salesChannel: {
            data: {
              type: 'marellosaleschannels',
              id: saleschannel
            }
          }
        }
      }
    })
  });

  if (!res.ok) {
    throw new Error('Failed to create a new cart. Please try again.');
  }

  const cartRes = await res.json();

  if (cartRes?.data?.id && currentCartData) {
    return cartRes.data.id;
  } else if (cartRes.data?.id && !currentCartData) {
    (await cookies()).set(
      'cart',
      JSON.stringify({
        cartId: cartRes.data.id,
        cartLabel: 'Shopping List'
      }),
      {
        maxAge: 24 * 60 * 60,
        httpOnly: true
      }
    );

    return cartRes.data.id;
  }

  return '';
}

export async function deleteCart(cartId: string) {
  const token = await getAuthToken();

  if (!token) {
    return null;
  }

  const res = await fetch(`${apiEndpoint}/marelloshoppinglists/${cartId}`, {
    method: 'DELETE',
    headers: {
      'Content-Type': 'application/vnd.api+json',
      Authorization: `Bearer ${token}`
    }
  });

  if (!res.ok) {
    throw new Error('Failed to delete the cart. Please try again.');
  }

  const currentCartCookie = (await cookies()).get('cart')?.value;
  const currentCartData = currentCartCookie ? JSON.parse(currentCartCookie) : null;

  if (currentCartData) {
    let currentCartId = currentCartData.cartId;
    let cartLabel = currentCartData.cartLabel;

    (await cookies()).set(
      'cart',
      JSON.stringify({
        cartId: currentCartId,
        cartLabel
      }),
      {
        maxAge: 24 * 60 * 60,
        httpOnly: true
      }
    );

    return true;
  }

  return true;
}

export async function updateCart(
  id: string,
  label: string,
  current: boolean,
  totalQuantity: string
) {
  const token = await getAuthToken();

  if (!token) {
    return null;
  }

  const res = await fetch(`${apiEndpoint}/marelloshoppinglists/${id}`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/vnd.api+json',
      Authorization: `Bearer ${token}`
    },
    body: JSON.stringify({
      data: {
        type: 'marelloshoppinglists',
        id: id,
        attributes: {
          current: current,
          label: label,
          totalQuantity: totalQuantity
        }
      }
    })
  });

  if (!res.ok) {
    throw new Error('Failed to update the cart. Please try again.');
  }

  const cartResp = await res.json();
  const currentCartCookie = (await cookies()).get('cart')?.value;
  const currentCartData = currentCartCookie ? JSON.parse(currentCartCookie) : null;

  if (cartResp?.data && currentCartData) {
    let cartId = current ? cartResp.data.id : currentCartData.cartId;
    let cartLabel = current ? cartResp?.data?.attributes.label : currentCartData.cartLabel;
    let cartTotalQuantity = current
      ? cartResp?.data?.attributes.totalQuantity
      : currentCartData.totalQuantity;

    (await cookies()).set(
      'cart',
      JSON.stringify({
        cartId,
        cartLabel,
        totalQuantity: cartTotalQuantity
      }),
      {
        maxAge: 24 * 60 * 60,
        httpOnly: true
      }
    );

    return true;
  }
}

export async function addToCart({
  productsToAdd
}: {
  productsToAdd: ProductToAdd[];
}): Promise<CartItemResponse> {
  const token = await getAuthToken();

  if (!token) {
    return {
      cartItems: [],
      errors: []
    };
  }

  let cartCookie = (await cookies()).get('cart')?.value;
  let cartId = cartCookie ? JSON.parse(cartCookie).cartId : null;

  if (!cartId) {
    return {
      cartItems: [],
      errors: []
    };
  }

  const requests = productsToAdd.map((productToAdd) =>
    fetch(`${apiEndpoint}/marelloshoppinglistitems`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/vnd.api+json',
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({
        data: {
          type: 'marelloshoppinglistitems',
          attributes: {
            quantity: productToAdd.quantity
          },
          relationships: {
            shoppingList: {
              data: {
                type: 'marelloshoppinglists',
                id: cartId
              }
            },
            product: {
              data: {
                type: 'marelloproducts',
                id: productToAdd.id
              }
            }
          }
        }
      })
    })
  );

  const responses = await Promise.all(requests);

  const data = await Promise.all(
    responses.map(async (res, index) => {
      const productId = productsToAdd[index]?.id;
      const productQuantity = productsToAdd[index]?.quantity;
      if (!res.ok) {
        return {
          error: true,
          productId,
          productQuantity: productQuantity ? productQuantity : 0,
          status: res.status
        };
      }
      return {
        error: false,
        productId,
        productQuantity: productQuantity ? productQuantity : 0,
        status: res.status
      };
    })
  );

  // Type guards (optional but helps TS inference)
  const isError = (item: CartItemSuccess | CartItemError): item is CartItemError => item.error;
  const isSuccess = (item: CartItemSuccess | CartItemError): item is CartItemSuccess => !item.error;

  const errors = data.filter(isError);
  const cartItems = data.filter(isSuccess);
  const totalQuantityAdded = cartItems.reduce((acc, item) => acc + item.productQuantity, 0);
  const currentCartCookie = (await cookies()).get('cart')?.value;
  const currentCartData = currentCartCookie ? JSON.parse(currentCartCookie) : null;
  if (currentCartData) {
    let currentCartId = currentCartData.cartId;
    let cartLabel = currentCartData.cartLabel;
    let totalQuantity = currentCartData.totalQuantity
      ? parseInt(currentCartData.totalQuantity) + totalQuantityAdded
      : totalQuantityAdded;

    (await cookies()).set(
      'cart',
      JSON.stringify({
        cartId: currentCartId,
        cartLabel,
        totalQuantity: totalQuantity.toString()
      }),
      {
        maxAge: 24 * 60 * 60,
        httpOnly: true
      }
    );
  }

  return {
    cartItems,
    errors
  };
}

export async function removeFromCart(cartItemId: string) {
  const token = await getAuthToken();

  if (!token) {
    return [];
  }

  const res = await fetch(`${apiEndpoint}/marelloshoppinglistitems/${cartItemId}`, {
    method: 'DELETE',
    headers: {
      'Content-Type': 'application/vnd.api+json',
      Authorization: `Bearer ${token}`
    }
  });

  if (!res.ok) {
    throw new Error('Failed to remove the item from the cart. Please try again.');
  }

  return res.ok;
}

export async function editCartItem(cartItemId: string, quantity: string) {
  const token = await getAuthToken();

  if (!token) {
    return null;
  }

  const res = await fetch(`${apiEndpoint}/marelloshoppinglistitems/${cartItemId}`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/vnd.api+json',
      Authorization: `Bearer ${token}`
    },
    body: JSON.stringify({
      data: {
        type: 'marelloshoppinglistitems',
        id: cartItemId,
        attributes: {
          quantity
        }
      }
    })
  });

  if (!res.ok) {
    throw new Error('Failed to update the item quantity. Please try again.');
  }

  return res.ok;
}

export async function getCategories() {
  const token = await getAuthToken();

  if (!token) {
    return [];
  }

  const res = await fetch(`${apiEndpoint}/marellocategories?page[number]=1&page[size]=20&sort=id`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/vnd.api+json',
      Authorization: `Bearer ${token}`
    }
  });

  const categories = await res.json();

  return categories;
}

export async function getCategoryDetails({ collection }: { collection: string }) {
  const token = await getAuthToken();

  if (!token) {
    return [];
  }

  const res = await fetch(
    `${apiEndpoint}/marellocategories/${collection}?fields[marellocategories]=name,description`,
    {
      method: 'GET',
      headers: {
        'Content-Type': 'application/vnd.api+json',
        Authorization: `Bearer ${token}`
      }
    }
  );

  const category = await res.json();

  return category?.data;
}

export async function getCategoryProducts({
  collection,
  page,
  pageSize,
  sortBy,
  sortOrder
}: {
  collection: string;
  page?: string | number;
  pageSize?: string | number;
  sortBy?: string;
  sortOrder?: string;
}) {
  const token = await getAuthToken();

  if (!token) {
    return {
      products: [],
      totalCount: 0
    };
  }

  const salesChannelData = await getSalesChannelDetails();

  const res = await fetch(
    `${apiEndpoint}/marellocategories/${collection}/products?filter[saleschannels]=${saleschannel}&fields[marelloproducts]=id,prices&page[number]=${page}&page[size]=${pageSize}&sort=${sortOrder === 'asc' ? sortBy : `-${sortBy}`}`,
    {
      method: 'GET',
      headers: {
        'Content-Type': 'application/vnd.api+json',
        'X-include': 'noHateoas;totalCount',
        Authorization: `Bearer ${token}`
      }
    }
  );

  if (!res.ok) {
    return {
      products: [],
      totalCount: 0
    };
  }

  const totalCount = res.headers.get('x-include-total-count');

  const products = await res.json();
  const organization = salesChannelData?.organization;

  if (products.data.length > 0) {
    const productList = products.data.map((product: any) => product.id);

    const productsRes = await fetch(
      `${apiEndpoint}/marellofrontendproducts?filter[id]=${productList}&filter[organization]=${organization}&filter[saleschannels]=${saleschannel}&fields[marellofrontendproducts]=frontendData&page[size]=${pageSize}&sort=${sortOrder === 'asc' ? sortBy : `-${sortBy}`}`,
      {
        method: 'GET',
        headers: {
          'Content-Type': 'application/vnd.api+json',
          Authorization: `Bearer ${token}`
        }
      }
    );

    if (!productsRes.ok) {
      return {
        products: [],
        totalCount: 0
      };
    }

    const productData = await productsRes.json();

    if (!productData) {
      return {
        products: [],
        totalCount: 0
      };
    }

    const productsData = productData?.data.map((product: any) => {
      return {
        id: product.id,
        ...product.attributes.frontendData
      };
    });

    // add domain to image_url
    productsData.forEach((product: any) => {
      if (product.image.media_url) {
        product.image.media_url = `${domain}${product.image.media_url}`;
      }
    });

    return {
      products: productsData,
      totalCount: totalCount ? parseInt(totalCount) : 0
    };
  }

  return {
    products: [],
    totalCount: 0
  };
}

export async function getSearchProducts({
  query,
  page = '1',
  pageSize = '10'
}: {
  query?: string;
  page?: string | number;
  pageSize?: string | number;
}) {
  const token = await getAuthToken();

  if (!token || !query) {
    return {
      products: [],
      totalCount: 0
    };
  }

  const salesChannelData = await getSalesChannelDetails();
  const organization = salesChannelData?.organization;

  const res = await fetch(
    `${apiEndpoint}/rest/latest/search/advanced?query=select text.sku from (marello_product) where names like "${query}" or text sku like "${query}" or text barcode like "${query}"`,
    {
      method: 'GET',
      headers: {
        'Content-Type': 'application/vnd.api+json',
        Authorization: `Bearer ${token}`
      }
    }
  );

  if (!res.ok) {
    return {
      products: [],
      totalCount: 0
    };
  }

  const searchData = await res.json();

  if (!searchData.data || searchData.data.length === 0) {
    return {
      products: [],
      totalCount: 0
    };
  }

  const totalCount = searchData?.count;

  const productList = searchData.data.map((product: any) => {
    return product?.selected_data?.sku;
  });

  const productRes = await fetch(
    `${apiEndpoint}/marellofrontendproducts?filter[id]=${productList}&filter[organization]=${organization}&filter[saleschannels]=${saleschannel}&fields[marellofrontendproducts]=frontendData&page[number]=${page}&page[size]=${pageSize}&sort=id`,
    {
      method: 'GET',
      headers: {
        'Content-Type': 'application/vnd.api+json',
        Authorization: `Bearer ${token}`
      }
    }
  );

  if (!productRes.ok) {
    return {
      products: [],
      totalCount: 0
    };
  }

  const productData = await productRes.json();
  if (!productData.data) {
    return {
      products: [],
      totalCount: 0
    };
  }

  // add domain to image_url
  productData.data.forEach((product: any) => {
    if (product.attributes.frontendData.image.media_url) {
      product.attributes.frontendData.image.media_url = `${domain}${product.attributes.frontendData.image.media_url}`;
    }
  });

  return {
    products: productData.data.map((product: any) => ({
      id: product.id,
      ...product.attributes.frontendData
    })),
    totalCount: totalCount ? parseInt(totalCount) : 0
  };
}

export async function getProducts(handle: string) {
  const token = await getAuthToken();
  if (!token) {
    return null;
  }

  const salesChannelData = await getSalesChannelDetails();
  const organization = salesChannelData?.organization;

  const res = await fetch(
    `${apiEndpoint}/marellofrontendproducts?filter[id]=${handle}&filter[organization]=${organization}&filter[saleschannels]=${saleschannel}&fields[marellofrontendproducts]=frontendData&include=variants`,
    {
      method: 'GET',
      headers: {
        'Content-Type': 'application/vnd.api+json',
        Authorization: `Bearer ${token}`
      }
    }
  );

  if (!res.ok) {
    return null;
  }
  const productData = await res.json();

  if (!productData.data || productData.data.length === 0) {
    return null;
  }

  // add domain to image_url
  productData.data.forEach((product: any) => {
    if (product.attributes.frontendData.image.media_url) {
      product.attributes.frontendData.image.media_url = `${domain}${product.attributes.frontendData.image.media_url}`;
    }
  });

  return { id: productData.data[0]?.id, ...productData.data[0]?.attributes?.frontendData };
}

export async function getRelatedProducts(id: string, pageSize: number = 10) {
  const token = await getAuthToken();
  if (!token) {
    return [];
  }

  const res = await fetch(
    `${apiEndpoint}/marellorelatedproducts?filter[productSku]=${id}&fields[marellorelatedproducts]=relatedItem&page[number]=1&page[size]=${pageSize}&sort=id`,
    {
      method: 'GET',
      headers: {
        'Content-Type': 'application/vnd.api+json',
        Authorization: `Bearer ${token}`
      }
    }
  );

  if (!res.ok) {
    return [];
  }

  const relatedProductsData = await res.json();

  if (!relatedProductsData.data || relatedProductsData.data.length === 0) {
    return [];
  }

  const relatedProductSkus = relatedProductsData.data.map(
    (item: any) => item.relationships.relatedItem.data.id
  );

  const salesChannelData = await getSalesChannelDetails();
  const organization = salesChannelData?.organization;
  const productRes = await fetch(
    `${apiEndpoint}/marellofrontendproducts?filter[id]=${relatedProductSkus}&filter[organization]=${organization}&filter[saleschannels]=${saleschannel}&fields[marellofrontendproducts]=frontendData&page[number]=1&page[size]=${pageSize}&sort=id`,
    {
      method: 'GET',
      headers: {
        'Content-Type': 'application/vnd.api+json',
        Authorization: `Bearer ${token}`
      }
    }
  );
  if (!productRes.ok) {
    return [];
  }
  const productData = await productRes.json();
  if (!productData.data || productData.data.length === 0) {
    return [];
  }
  // add domain to image_url
  productData.data.forEach((product: any) => {
    if (product.attributes.frontendData.image.media_url) {
      product.attributes.frontendData.image.media_url = `${domain}${product.attributes.frontendData.image.media_url}`;
    }
  });
  return productData.data.map((product: any) => ({
    id: product.id,
    ...product.attributes.frontendData
  }));
}

export async function getUpsellProducts(id: string, pageSize: number = 10) {
  const token = await getAuthToken();
  if (!token) {
    return [];
  }
  const res = await fetch(
    `${apiEndpoint}/marelloupsellproducts?filter[productSku]=${id}&fields[marelloupsellproducts]=relatedItem&page[number]=1&page[size]=${pageSize}&sort=id`,
    {
      method: 'GET',
      headers: {
        'Content-Type': 'application/vnd.api+json',
        Authorization: `Bearer ${token}`
      }
    }
  );
  if (!res.ok) {
    return [];
  }
  const upsellProductsData = await res.json();
  if (!upsellProductsData.data || upsellProductsData.data.length === 0) {
    return [];
  }
  const upsellProductSkus = upsellProductsData.data.map(
    (item: any) => item.relationships.relatedItem.data.id
  );
  const salesChannelData = await getSalesChannelDetails();
  const organization = salesChannelData?.organization;
  const productRes = await fetch(
    `${apiEndpoint}/marellofrontendproducts?filter[id]=${upsellProductSkus}&filter[organization]=${organization}&filter[saleschannels]=${saleschannel}&fields[marellofrontendproducts]=frontendData&page[number]=1&page[size]=${pageSize}&sort=id`,
    {
      method: 'GET',
      headers: {
        'Content-Type': 'application/vnd.api+json',
        Authorization: `Bearer ${token}`
      }
    }
  );
  if (!productRes.ok) {
    return [];
  }
  const productData = await productRes.json();
  if (!productData.data || productData.data.length === 0) {
    return [];
  }
  // add domain to image_url
  productData.data.forEach((product: any) => {
    if (product.attributes.frontendData.image.media_url) {
      product.attributes.frontendData.image.media_url = `${domain}${product.attributes.frontendData.image.media_url}`;
    }
  });
  return productData.data.map((product: any) => ({
    id: product.id,
    ...product.attributes.frontendData
  }));
}

export async function getCustomerTickets() {
  const token = await getAuthToken();

  if (!token) {
    return [];
  }

  const customerData = await getCustomerData();
  const email = customerData ? JSON.parse(customerData).emailLowercase : '';
  const salesChannelData = await getSalesChannelDetails();
  const organization = salesChannelData?.organization;
  if (!email) {
    return [];
  }

  const res = await fetch(
    `${apiEndpoint}/marellotickets?filter[customer]=${email}&filter[organization]=${organization}&fields[marellotickets]=subject,ticketStatus,ticketPriority,createdAt,updatedAt,category&include=ticketStatus,ticketPriority,category&page[number]=1&sort=-id`,
    {
      method: 'GET',
      headers: {
        'Content-Type': 'application/vnd.api+json',
        Authorization: `Bearer ${token}`
      }
    }
  );

  if (!res.ok) {
    return [];
  }
  const ticketsResponse = await res.json();
  const ticketsData = ticketsResponse?.data || [];
  const ticketStatusData = ticketsResponse?.included?.filter(
    (item: any) => item.type === 'marelloticketstatuses'
  );

  const ticketPriorityData = ticketsResponse?.included?.filter(
    (item: any) => item.type === 'marelloticketpriorities'
  );

  const ticketCategoryData = ticketsResponse?.included?.filter(
    (item: any) => item.type === 'marelloticketcategories'
  );

  const tickets = ticketsData.map((ticket: any) => {
    return {
      id: ticket.id,
      category: ticketCategoryData
        ? ticketCategoryData.find(
            (category: any) => category.id === ticket.relationships.category.data.id
          )?.attributes.name
        : '',
      subject: ticket.attributes.subject,
      open:
        ticket?.relationships?.ticketStatus?.data?.id === 'open' ||
        ticket?.relationships?.ticketStatus?.data?.id === 'in_progress',
      status: ticketStatusData
        ? ticketStatusData.find(
            (status: any) => status.id === ticket.relationships.ticketStatus.data.id
          )?.attributes.name
        : '',
      priority: ticketPriorityData
        ? ticketPriorityData.find(
            (priority: any) => priority.id === ticket.relationships.ticketPriority.data.id
          )?.attributes.name
        : '',
      createdAt: ticket.attributes.createdAt,
      updatedAt: ticket.attributes.updatedAt
    };
  });

  return tickets;
}

export async function getCollections() {
  const token = await getAuthToken();

  if (!token) {
    return { defaultCollections: [], companyCollections: [] };
  }

  const customerData = await getCustomerData();
  const email = customerData ? JSON.parse(customerData).emailLowercase : '';
  const companyId = customerData ? JSON.parse(customerData).companyId : '';
  if (!email) {
    return { defaultCollections: [], companyCollections: [] };
  }

  const res = await fetch(
    `${apiEndpoint}/marellocategories?filter[companies]=${companyId}&filter[type]=default&page[number]=1&page[size]=20&sort=id`,
    {
      method: 'GET',
      headers: {
        'Content-Type': 'application/vnd.api+json',
        Authorization: `Bearer ${token}`
      }
    }
  );

  const defaultCollectionsJson = await res.json();
  const defaultCollectionsData = defaultCollectionsJson?.data || [];

  const defaultCollections =
    defaultCollectionsData && defaultCollectionsData.length > 0
      ? defaultCollectionsData.map((category: any) => ({
          id: category.id,
          productCount: category?.relationships?.products?.data?.length || 0,
          products: category.relationships.products?.data || [],
          ...category.attributes
        }))
      : [];

  const companyRes = await fetch(
    `${apiEndpoint}/marellocategories?filter[companies]=${companyId}&filter[type]=customer&page[number]=1&page[size]=20&sort=id`,
    {
      method: 'GET',
      headers: {
        'Content-Type': 'application/vnd.api+json',
        Authorization: `Bearer ${token}`
      }
    }
  );
  const companyCollectionsJson = await companyRes.json();
  const companyCollectionsData = companyCollectionsJson?.data || [];

  // Filter out categories that have isPersonal set to true and relationship customer id is not current user email
  const filteredCompanyCollections = companyCollectionsData.filter((category: any) => {
    const isPersonal = category.attributes.isPersonal;
    const customerRelationship = category.relationships.customer?.data;
    return !isPersonal || (customerRelationship && customerRelationship.id === email);
  });

  const companyCollections =
    filteredCompanyCollections && filteredCompanyCollections.length > 0
      ? filteredCompanyCollections.map((category: any) => ({
          id: category.id,
          productCount: category?.relationships?.products?.data?.length || 0,
          products: category.relationships.products?.data || [],
          isCurrentUser: category.relationships.customer?.data?.id === email,
          ...category.attributes
        }))
      : [];

  return {
    defaultCollections,
    companyCollections
  };
}

export async function getCustomerCollections() {
  const token = await getAuthToken();
  if (!token) {
    return [];
  }
  const customerData = await getCustomerData();
  const email = customerData ? JSON.parse(customerData).emailLowercase : '';

  if (!email) {
    return [];
  }

  const res = await fetch(
    `${apiEndpoint}/marellocategories?filter[customer]=${email}&filter[type]=customer&page[number]=1&page[size]=20&sort=id`,
    {
      method: 'GET',
      headers: {
        'Content-Type': 'application/vnd.api+json',
        Authorization: `Bearer ${token}`
      }
    }
  );

  if (!res.ok) {
    return [];
  }

  const categoriesResponse = await res.json();

  const categoriesData = categoriesResponse?.data || [];

  const categories = categoriesData.map((category: any) => ({
    id: category.id,
    productCount: category?.relationships?.products?.data?.length || 0,
    products: category.relationships.products?.data || [],
    ...category.attributes
  }));
  return categories;
}

export async function createCollection(name: string, description: string, isPersonal: boolean) {
  const token = await getAuthToken();

  if (!token) {
    return null;
  }

  const customerData = await getCustomerData();
  const email = customerData ? JSON.parse(customerData).emailLowercase : '';
  const companyId = customerData ? JSON.parse(customerData).companyId : '';
  // with an extra hash to ensure uniqueness
  const code = `collection-${name.toLowerCase().replace(/\s+/g, '-')}` + `-${Date.now()}`;

  const res = await fetch(`${apiEndpoint}/marellocategories`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/vnd.api+json',
      Authorization: `Bearer ${token}`
    },
    body: JSON.stringify({
      data: {
        type: 'marellocategories',
        attributes: {
          code,
          categoryType: 'customer',
          name,
          description,
          isPersonal: isPersonal
        },
        relationships: {
          companies: {
            data: companyId
              ? [
                  {
                    type: 'marellocompanies',
                    id: companyId
                  }
                ]
              : []
          },
          customer: {
            data: {
              type: 'marellocustomers',
              id: email
            }
          }
        }
      }
    })
  });

  if (!res.ok) {
    return null;
  }

  const categoryResponse = await res.json();

  return {
    id: categoryResponse.data.id,
    productCount: 0,
    ...categoryResponse.data.attributes
  };
}

export async function updateCollection(
  collectionId: string,
  name: string,
  description: string,
  isPersonal: boolean
) {
  const token = await getAuthToken();

  if (!token) {
    return null;
  }

  const res = await fetch(`${apiEndpoint}/marellocategories/${collectionId}`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/vnd.api+json',
      Authorization: `Bearer ${token}`
    },
    body: JSON.stringify({
      data: {
        type: 'marellocategories',
        id: collectionId,
        attributes: {
          name,
          description,
          isPersonal
        }
      }
    })
  });

  if (!res.ok) {
    throw new Error('Failed to update the collection. Please try again.');
  }

  const categoryResponse = await res.json();

  return {
    id: categoryResponse.data.id,
    productCount: categoryResponse?.data?.relationships?.products?.data?.length || 0,
    ...categoryResponse.data.attributes
  };
}

export async function removeCollection(collectionId: string) {
  const token = await getAuthToken();

  if (!token) {
    return null;
  }

  const res = await fetch(`${apiEndpoint}/marellocategories/${collectionId}`, {
    method: 'DELETE',
    headers: {
      'Content-Type': 'application/vnd.api+json',
      Authorization: `Bearer ${token}`
    }
  });

  if (!res.ok) {
    throw new Error('Failed to delete the collection. Please try again.');
  }

  return true;
}

export async function addProductToCollection(
  collectionId: string,
  productId: string,
  collectionProducts: string[] = []
) {
  const token = await getAuthToken();

  if (!token) {
    return null;
  }

  const res = await fetch(`${apiEndpoint}/marellocategories/${collectionId}`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/vnd.api+json',
      Authorization: `Bearer ${token}`
    },
    body: JSON.stringify({
      data: {
        type: 'marellocategories',
        id: collectionId,
        relationships: {
          products: {
            data: [
              ...collectionProducts.map((id) => ({
                type: 'marelloproducts',
                id
              }))
            ]
          }
        }
      }
    })
  });

  if (!res.ok) {
    throw new Error('Failed to add the product to the collection. Please try again.');
  }

  return true;
}

export async function removeProductFromCollection(
  collectionId: string,
  collectionProducts: string[] = []
) {
  const token = await getAuthToken();
  if (!token) {
    return null;
  }

  const res = await fetch(`${apiEndpoint}/marellocategories/${collectionId}`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/vnd.api+json',
      Authorization: `Bearer ${token}`
    },
    body: JSON.stringify({
      data: {
        type: 'marellocategories',
        id: collectionId,
        relationships: {
          products: {
            data: [
              ...collectionProducts.map((id) => ({
                type: 'marelloproducts',
                id
              }))
            ]
          }
        }
      }
    })
  });

  if (!res.ok) {
    throw new Error('Failed to remove the product from the collection. Please try again.');
  }

  return true;
}

export async function getCollectionDetails(collectionId: string) {
  const token = await getAuthToken();

  if (!token) {
    return null;
  }

  const res = await fetch(
    `${apiEndpoint}/marellocategories/${collectionId}?fields[marellocategories]=name,description,code,createdAt,updatedAt`,
    {
      method: 'GET',
      headers: {
        'Content-Type': 'application/vnd.api+json',
        Authorization: `Bearer ${token}`
      }
    }
  );

  if (!res.ok) {
    return null;
  }

  const categoryResponse = await res.json();

  return categoryResponse?.data ? categoryResponse.data.attributes : null;
}

export async function getTicketDetails(ticketId: string) {
  const token = await getAuthToken();
  if (!token) {
    return null;
  }

  const customerData = await getCustomerData();
  const email = customerData ? JSON.parse(customerData).emailLowercase : '';
  const salesChannelData = await getSalesChannelDetails();
  const organization = salesChannelData?.organization;

  const res = await fetch(
    `${apiEndpoint}/marellotickets?filter[customer]=${email}&filter[id]=${ticketId}&filter[organization]=${organization}&fields[marellotickets]=subject,description,ticketStatus,ticketPriority,category,createdAt,updatedAt&include=ticketStatus,ticketPriority,category`,
    {
      method: 'GET',
      headers: {
        'Content-Type': 'application/vnd.api+json',
        Authorization: `Bearer ${token}`
      }
    }
  );
  if (!res.ok) {
    return null;
  }
  const ticketResponse = await res.json();
  const ticketData = ticketResponse?.data[0];
  if (!ticketData) {
    return null;
  }
  const ticketStatusData = ticketResponse?.included?.filter(
    (item: any) => item.type === 'marelloticketstatuses'
  );
  const ticketPriorityData = ticketResponse?.included?.filter(
    (item: any) => item.type === 'marelloticketpriorities'
  );
  const ticketCategoryData = ticketResponse?.included?.filter(
    (item: any) => item.type === 'marelloticketcategories'
  );

  const ticketDetails = {
    id: ticketData.id,
    subject: ticketData.attributes.subject,
    description: ticketData.attributes.description,
    createdAt: ticketData.attributes.createdAt,
    updatedAt: ticketData.attributes.updatedAt,
    status: ticketStatusData
      ? ticketStatusData.find(
          (status: any) => status.id === ticketData.relationships.ticketStatus.data.id
        )?.attributes.name
      : '',
    priority: ticketPriorityData
      ? ticketPriorityData.find(
          (priority: any) => priority.id === ticketData.relationships.ticketPriority.data.id
        )?.attributes.name
      : '',
    category: ticketCategoryData
      ? ticketCategoryData.find(
          (category: any) => category.id === ticketData.relationships.category.data.id
        )?.attributes.name
      : ''
  };

  return ticketDetails;
}

export async function getCustomerTicketsWidget() {
  const token = await getAuthToken();

  if (!token) {
    return [];
  }

  const customerData = await getCustomerData();
  const email = customerData ? JSON.parse(customerData).emailLowercase : '';
  const salesChannelData = await getSalesChannelDetails();
  const organization = salesChannelData?.organization;
  if (!email) {
    return [];
  }

  const res = await fetch(
    `${apiEndpoint}/marellotickets?filter[customer]=${email}&filter[organization]=${organization}&filter[ticketStatus]=open,in_progress&fields[marellotickets]=subject,ticketStatus,ticketPriority,createdAt&include=ticketStatus,ticketPriority&page[number]=1&page[size]=5&sort=-id`,
    {
      method: 'GET',
      headers: {
        'Content-Type': 'application/vnd.api+json',
        Authorization: `Bearer ${token}`
      }
    }
  );

  if (!res.ok) {
    return [];
  }

  const ticketsResponse = await res.json();

  const ticketsData = ticketsResponse?.data || [];

  const ticketStatusData = ticketsResponse?.included?.filter(
    (item: any) => item.type === 'marelloticketstatuses'
  );

  const ticketPriorityData = ticketsResponse?.included?.filter(
    (item: any) => item.type === 'marelloticketpriorities'
  );

  const tickets = ticketsData.map((ticket: any) => {
    return {
      id: ticket.id,
      subject: ticket.attributes.subject,
      status: ticketStatusData
        ? ticketStatusData.find(
            (status: any) => status.id === ticket.relationships.ticketStatus.data.id
          )?.attributes.name
        : '',
      priority: ticketPriorityData
        ? ticketPriorityData.find(
            (priority: any) => priority.id === ticket.relationships.ticketPriority.data.id
          )?.attributes.name
        : '',
      createdAt: ticket.attributes.createdAt
    };
  });

  return tickets;
}

export async function getTicketCategories() {
  const token = await getAuthToken();

  if (!token) {
    return [];
  }

  const res = await fetch(`${apiEndpoint}/marelloticketcategories`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/vnd.api+json',
      Authorization: `Bearer ${token}`
    }
  });

  const categories = await res.json();

  const categoriesData = categories ? categories.data : [];

  return categoriesData;
}

export async function createTicket({
  customerData,
  relationshipData
}: {
  customerData: any;
  relationshipData: any;
}) {
  const token = await getAuthToken();

  if (!token) {
    return null;
  }

  const salesChannelDetails = await getSalesChannelDetails();
  const organization = salesChannelDetails?.organization;

  const ticketCategoryData = {
    category: {
      data: {
        type: 'marelloticketcategories',
        id: relationshipData?.category
      }
    }
  };
  const ticketSourceData = {
    ticketSource: {
      data: {
        type: 'marelloticketsources',
        id: relationshipData?.ticketSource
      }
    }
  };
  const ticketStatusData = {
    ticketStatus: {
      data: {
        type: 'marelloticketstatuses',
        id: relationshipData?.ticketStatus
      }
    }
  };

  const ticketPriorityData = {
    ticketPriority: {
      data: {
        type: 'marelloticketpriorities',
        id: relationshipData?.ticketPriority
      }
    }
  };

  const res = await fetch(`${apiEndpoint}/marellotickets`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/vnd.api+json',
      Authorization: `Bearer ${token}`
    },
    body: JSON.stringify({
      data: {
        type: 'marellotickets',
        attributes: {
          ...customerData
        },
        relationships: {
          ...ticketCategoryData,
          ...ticketStatusData,
          ...ticketPriorityData,
          ...ticketSourceData,
          organization: {
            data: {
              type: 'organizations',
              id: organization
            }
          }
        }
      }
    })
  });

  if (!res.ok) {
    throw new Error('Failed to submit the data. Please try again.');
  }

  return res.ok;
}

export async function getMessagesWidget() {
  const token = await getAuthToken();

  if (!token) {
    return [];
  }

  const customerData = await getCustomerData();
  const email = customerData ? JSON.parse(customerData).emailLowercase : '';
  const salesChannelData = await getSalesChannelDetails();
  const organization = salesChannelData?.organization;
  const localizationId = customerData ? JSON.parse(customerData).localizationId : '';
  const customerGroup = customerData ? JSON.parse(customerData)?.customerGroup : '';

  if (!email) {
    return [];
  }

  const res = await fetch(
    `${apiEndpoint}/marellofrontendmessages?filter[organization]=${organization}&include=titles,texts&page[number]=1&page[size]=5&sort=-id`,
    {
      method: 'GET',
      headers: {
        'Content-Type': 'application/vnd.api+json',
        Authorization: `Bearer ${token}`
      }
    }
  );

  if (!res.ok) {
    return [];
  }

  const messagesResponse = await res.json();

  const messagesData = messagesResponse?.data || [];
  const includedData = messagesResponse?.included || [];
  const filteredMessages = messagesData.filter(
    (message: any) =>
      message.relationships?.customerGroup?.data?.id === customerGroup ||
      !message.relationships?.customerGroup?.data
  );

  const messages = filteredMessages.map((message: any) => {
    const titles =
      message?.relationships?.titles?.data && message.relationships.titles.data.length > 0
        ? message.relationships.titles.data.map((title: any) => {
            const titleData = includedData.find(
              (item: any) => item.id === title.id && item.type === 'localizedfallbackvalues'
            );
            return titleData ? titleData : '';
          })
        : [];
    const title =
      titles.find((title: any) => title.relationships?.localization?.data?.id === localizationId)
        ?.attributes?.string ||
      titles.find((title: any) => title.relationships?.localization?.data === null)?.attributes
        ?.string ||
      '';

    const texts =
      message?.relationships?.texts?.data && message.relationships.texts.data.length > 0
        ? message.relationships.texts.data.map((text: any) => {
            const textData = includedData.find(
              (item: any) => item.id === text.id && item.type === 'localizedfallbackvalues'
            );
            return textData ? textData : '';
          })
        : [];

    const text =
      texts.find((text: any) => text.relationships?.localization?.data?.id === localizationId)
        ?.attributes?.text ||
      texts.find((text: any) => text.relationships?.localization?.data === null)?.attributes
        ?.text ||
      '';

    return {
      id: message.id,
      type: message.attributes.frontendMessageType,
      createdAt: message.attributes.createdAt,
      promote: message.attributes.promote,
      title,
      text
    };
  });
  // Sort message by type === 'alert' first, then by promote === true, then by createdAt
  messages.sort((a: any, b: any) => {
    if (a.type === 'alert' && b.type !== 'alert') return -1;
    if (a.type !== 'alert' && b.type === 'alert') return 1;
    if (a.promote && !b.promote) return -1;
    if (!a.promote && b.promote) return 1;
    return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
  });

  return messages;
}

export async function getCompanyAddresses(companyId: string) {
  const token = await getAuthToken();

  if (!token) {
    return [];
  }

  const res = await fetch(
    `${apiEndpoint}/marellocompanies/${companyId}?fields[marellocompanies]=addresses&include=addresses`,
    {
      method: 'GET',
      headers: {
        'Content-Type': 'application/vnd.api+json',
        Authorization: `Bearer ${token}`
      }
    }
  );

  const companyResponse = await res.json();

  const addresses = companyResponse?.included?.filter(
    (item: any) => item.type === 'marelloaddresses'
  );

  if (!addresses || addresses.length === 0) {
    return [];
  }

  const formattedAddresses = addresses.map((address: any) => {
    return {
      id: address.id,
      street: address.attributes.street,
      city: address.attributes.city,
      postalCode: address.attributes.postalCode,
      country: address.relationships.country.data.id
    };
  });

  return formattedAddresses;
}

export async function getCompanyUsers(companyId: string) {
  const token = await getAuthToken();

  if (!token) {
    return [];
  }

  const res = await fetch(
    `${apiEndpoint}/marellocompanies/${companyId}?fields[marellocompanies]=customers&fields[marellocustomers]=id,firstName,lastName&include=customers`,
    {
      method: 'GET',
      headers: {
        'Content-Type': 'application/vnd.api+json',
        Authorization: `Bearer ${token}`
      }
    }
  );

  const companyResponse = await res.json();

  const companyUsers = companyResponse?.included?.length > 0 ? companyResponse?.included : [];

  return companyUsers;
}

export async function createOrder({
  items,
  shippingAddress,
  shippingDate,
  poNumber,
  orderNote
}: {
  items: any;
  shippingAddress: string;
  shippingDate: string;
  poNumber: string;
  orderNote: string;
}) {
  const token = await getAuthToken();

  if (!token) {
    return null;
  }

  const customerData = await getCustomerData();
  const email = customerData ? JSON.parse(customerData).emailLowercase : '';
  const discount = customerData ? JSON.parse(customerData).discountPercentage : 0;

  if (!email) {
    return null;
  }

  //add totals of each item
  const total = items.reduce((acc: number, item: any) => {
    const totalPrice = discount
      ? Number(item.total) - (Number(item.total) * discount) / 100
      : item.total;
    return acc + totalPrice;
  }, 0);

  const res = await fetch(`${apiEndpoint}/marelloorders`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/vnd.api+json',
      Authorization: `Bearer ${token}`
    },
    body: JSON.stringify({
      data: {
        type: 'marelloorders',
        attributes: {
          poNumber: poNumber,
          orderNote: orderNote,
          paymentMethod: 'mastercard',
          shippingMethod: 'manual_shipping_3',
          subtotal: total,
          grandTotal: total
        },
        relationships: {
          billingAddress: {
            data: {
              type: 'marelloaddresses',
              id: shippingAddress
            }
          },
          shippingAddress: {
            data: {
              type: 'marelloaddresses',
              id: shippingAddress
            }
          },
          customer: {
            data: {
              type: 'marellocustomers',
              id: email
            }
          },
          salesChannel: {
            data: {
              type: 'marellosaleschannels',
              id: saleschannel
            }
          },
          items: {
            data: items.map((item: any) => {
              return {
                type: 'marelloorderitems',
                id: `unique-id-${item.id}`
              };
            })
          }
        }
      },
      included: items.map((item: any) => {
        return {
          type: 'marelloorderitems',
          id: `unique-id-${item.id}`,
          attributes: {
            quantity: item.quantity,
            price: discount
              ? Number(item.price) - (Number(item.price) * discount) / 100
              : item.price,
            tax: 0,
            rowTotalInclTax: discount
              ? Number(item.total) - (Number(item.total) * discount) / 100
              : item.total,
            rowTotalExclTax: discount
              ? Number(item.total) - (Number(item.total) * discount) / 100
              : item.total,
            itemType: 'delivery'
          },
          relationships: {
            product: {
              data: {
                type: 'marelloproducts',
                id: item.sku
              }
            },
            taxCode: {
              data: {
                type: 'marellotaxcodes',
                id: 'NL_high'
              }
            }
          }
        };
      })
    })
  });

  if (!res.ok) {
    throw new Error('Failed to create the order. Please try again.');
  }

  return res.ok;
}

export async function getCompanyDetails(companyId: string) {
  const token = await getAuthToken();

  if (!token) {
    return null;
  }

  const res = await fetch(
    `${apiEndpoint}/marellocompanies/${companyId}?fields[marellocompanies]=name,companyNumber,taxIdentificationNumber,discountPercentage,paymentTerm&include=paymentTerm`,
    {
      method: 'GET',
      headers: {
        'Content-Type': 'application/vnd.api+json',
        Authorization: `Bearer ${token}`
      }
    }
  );

  const companyData = await res.json();

  if (companyData?.data?.attributes) {
    const paymentTerm = companyData?.included?.find(
      (item: any) => item.type === 'marellopaymentterms'
    );
    const paymentTermDays = paymentTerm ? paymentTerm.attributes.term : null;

    return {
      ...companyData.data.attributes,
      paymentTerm: paymentTermDays
    };
  }

  return null;
}

export async function getSalesRepresentative(companyId: string) {
  if (!companyId) {
    return null;
  }

  const token = await getAuthToken();

  if (!token) {
    return null;
  }

  const res = await fetch(
    `${apiEndpoint}/marellocompanies/${companyId}?fields[marellocompanies]=salesRepresentative,fallbackSalesRepresentative&include=salesRepresentative,salesRepresentative.avatar,fallbackSalesRepresentative,fallbackSalesRepresentative.avatar`,
    {
      method: 'GET',
      headers: {
        'Content-Type': 'application/vnd.api+json',
        Authorization: `Bearer ${token}`
      }
    }
  );

  const companyData = await res.json();

  if (!companyData?.data) {
    return null;
  }

  const salesRepresentative = companyData.included.find(
    (item: any) =>
      item.type === 'users' &&
      item.id === companyData.data.relationships.salesRepresentative.data?.id
  );

  const salesRepresentativeImage = salesRepresentative?.relationships?.avatar?.data
    ? companyData.included.find(
        (item: any) =>
          item.type === 'files' && item.id === salesRepresentative.relationships.avatar?.data?.id
      )
    : null;

  const fallbackSalesRepresentative = companyData.included.find(
    (item: any) =>
      item.type === 'users' &&
      item.id === companyData.data.relationships.fallbackSalesRepresentative.data?.id
  );

  const fallbackSalesRepresentativeImage = fallbackSalesRepresentative?.relationships?.avatar?.data
    ? companyData.included.find(
        (item: any) =>
          item.type === 'files' &&
          item.id === fallbackSalesRepresentative.relationships.avatar.data.id
      )
    : null;

  return salesRepresentative
    ? {
        id: salesRepresentative.id,
        firstName: salesRepresentative.attributes.firstName,
        lastName: salesRepresentative.attributes.lastName,
        email: salesRepresentative.attributes.email,
        phone: salesRepresentative.attributes.phone,
        title: salesRepresentative.attributes.title,
        image: salesRepresentativeImage ? salesRepresentativeImage?.attributes?.content : null
      }
    : fallbackSalesRepresentative
      ? {
          id: fallbackSalesRepresentative.id,
          firstName: fallbackSalesRepresentative.attributes.firstName,
          lastName: fallbackSalesRepresentative.attributes.lastName,
          email: fallbackSalesRepresentative.attributes.email,
          phone: fallbackSalesRepresentative.attributes.phone,
          title: fallbackSalesRepresentative.attributes.title,
          image: fallbackSalesRepresentativeImage
            ? fallbackSalesRepresentativeImage?.attributes?.content
            : null
        }
      : null;
}

export async function getCustomerOrders(email: string) {
  const token = await getAuthToken();

  if (!token) {
    return null;
  }

  const res = await fetch(
    `${apiEndpoint}/marelloorders?filter[customer]=${email}&fields[marelloaddresses]=street,city,postalCode,country&fields[marelloorders]=orderNumber,grandTotal,purchaseDate,shippingAddress,orderStatus&include=shippingAddress,orderStatus&page[number]=1&page[size]=10&sort=-id`,
    {
      method: 'GET',
      headers: {
        'Content-Type': 'application/vnd.api+json',
        Authorization: `Bearer ${token}`
      }
    }
  );

  const ordersJSON = await res.json();

  if (!ordersJSON.data) {
    return null;
  }

  const orders = ordersJSON.data;
  const ordersIncluded = ordersJSON.included;

  const formattedOrders = orders.map((order: any) => {
    const shippingAddress = ordersIncluded.find(
      (item: any) => item.id === order.relationships.shippingAddress.data.id
    );
    const orderStatus = ordersIncluded.find(
      (item: any) => item.id === order.relationships.orderStatus.data.id
    );

    return {
      id: order.id,
      orderNumber: order.attributes.orderNumber,
      grandTotal: order.attributes.grandTotal,
      purchaseDate: order.attributes.purchaseDate,
      shippingAddress: {
        ...shippingAddress.attributes,
        country: shippingAddress.relationships.country.data.id
      },
      orderStatus: {
        id: orderStatus.id,
        ...orderStatus.attributes
      }
    };
  });

  return formattedOrders;
}

export async function getOrderDetails(orderId: string) {
  const token = await getAuthToken();

  if (!token) {
    return null;
  }

  const res = await fetch(
    `${apiEndpoint}/marelloorders/${orderId}?include=items,shippingAddress,billingAddress,orderStatus`,
    {
      method: 'GET',
      headers: {
        'Content-Type': 'application/vnd.api+json',
        Authorization: `Bearer ${token}`
      }
    }
  );

  const orderJSON = await res.json();

  if (!orderJSON.data || orderJSON.data.length === 0) {
    return null;
  }

  const order = orderJSON.data;
  const orderIncluded = orderJSON.included;

  const shippingAddress = orderIncluded.find(
    (item: any) => item.id === order.relationships.shippingAddress.data.id
  );
  const billingAddress = orderIncluded.find(
    (item: any) => item.id === order.relationships.billingAddress.data.id
  );
  const orderStatus = orderIncluded.find(
    (item: any) => item.id === order.relationships.orderStatus.data.id
  );

  const formattedOrderItems = orderIncluded
    .filter((item: any) => item.type === 'marelloorderitems')
    .map((item: any) => {
      return {
        id: item.id,
        name: item.attributes.productName,
        sku: item.attributes.productSku,
        quantity: item.attributes.quantity,
        price: item.attributes.price,
        tax: item.attributes.tax,
        rowTotalInclTax: item.attributes.rowTotalInclTax,
        rowTotalExclTax: item.attributes.rowTotalExclTax,
        itemType: item.attributes.itemType
      };
    });

  return {
    id: order.id,
    orderNumber: order.attributes.orderNumber,
    totals: {
      grandTotal: order.attributes.grandTotal,
      subtotal: order.attributes.subtotal,
      totalTax: order.attributes.totalTax,
      shipping: order.attributes.shippingAmountInclTax
    },
    purchaseDate: order.attributes.purchaseDate,
    shippingAddress: {
      ...shippingAddress.attributes,
      country: shippingAddress.relationships.country.data.id
    },
    billingAddress: {
      ...billingAddress.attributes,
      country: billingAddress.relationships.country.data.id
    },
    orderStatus: orderStatus.attributes,
    items: formattedOrderItems
  };
}

export async function getCustomerOrdersWidget() {
  const token = await getAuthToken();

  if (!token) {
    return null;
  }

  const customerData = await getCustomerData();
  const email = customerData ? JSON.parse(customerData).emailLowercase : '';

  if (!email) {
    return null;
  }

  const res = await fetch(
    `${apiEndpoint}/marelloorders?filter[customer]=${email}&fields[marelloorders]=orderNumber,grandTotal,purchaseDate,orderStatus&include=orderStatus&page[number]=1&page[size]=5&sort=-id`,
    {
      method: 'GET',
      headers: {
        'Content-Type': 'application/vnd.api+json',
        Authorization: `Bearer ${token}`
      }
    }
  );

  const ordersJSON = await res.json();

  if (!ordersJSON.data || ordersJSON.data.length === 0) {
    return null;
  }

  const orders = ordersJSON.data;
  const ordersIncluded = ordersJSON.included;

  const formattedOrders = orders.map((order: any) => {
    const orderStatus = ordersIncluded.find(
      (item: any) => item.id === order.relationships.orderStatus.data.id
    );

    return {
      id: order.id,
      orderNumber: order.attributes.orderNumber,
      grandTotal: order.attributes.grandTotal,
      purchaseDate: order.attributes.purchaseDate,
      orderStatus: {
        id: orderStatus.id,
        ...orderStatus.attributes
      }
    };
  });

  const filteredOrders = formattedOrders.filter((order: any) => order.orderStatus.id !== 'shipped');

  return filteredOrders;
}

export const getInvoices = async () => {
  const token = await getAuthToken();

  if (!token) {
    return null;
  }

  const customerData = await getCustomerData();
  const companyId = customerData ? JSON.parse(customerData).companyId : '';

  if (!companyId) {
    return null;
  }

  const res = await fetch(
    `${apiEndpoint}/marelloinvoices?filter[company]=${companyId}&page[number]=1&page[size]=10&sort=-id`,
    {
      method: 'GET',
      headers: {
        'Content-Type': 'application/vnd.api+json',
        Authorization: `Bearer ${token}`
      }
    }
  );

  const invoicesJSON = await res.json();

  if (!invoicesJSON.data || invoicesJSON.data.length === 0) {
    return null;
  }

  return invoicesJSON.data;
};

export async function getInvoiceDetails(invoiceId: string) {
  const token = await getAuthToken();

  if (!token) {
    return null;
  }

  const res = await fetch(
    `${apiEndpoint}/marelloinvoices/${invoiceId}?include=items,shippingAddress,billingAddress`,
    {
      method: 'GET',
      headers: {
        'Content-Type': 'application/vnd.api+json',
        'X-include': 'noHateoas',
        Authorization: `Bearer ${token}`
      }
    }
  );

  const invoiceJSON = await res.json();

  if (!invoiceJSON.data || invoiceJSON.data.length === 0) {
    return null;
  }

  const invoice = invoiceJSON.data;
  const invoiceIncluded = invoiceJSON.included;

  const shippingAddress = invoiceIncluded.find(
    (item: any) => item.id === invoice.relationships.shippingAddress.data.id
  );
  const billingAddress = invoiceIncluded.find(
    (item: any) => item.id === invoice.relationships.billingAddress.data.id
  );

  const formattedInvoiceItems = invoiceIncluded
    .filter((item: any) => item.type === 'marelloinvoiceitems')
    .map((item: any) => {
      return {
        id: item.id,
        name: item.attributes.productName,
        sku: item.attributes.productSku,
        quantity: item.attributes.quantity,
        price: item.attributes.price,
        tax: item.attributes.tax,
        rowTotalInclTax: item.attributes.rowTotalInclTax,
        rowTotalExclTax: item.attributes.rowTotalExclTax
      };
    });

  const orderId = invoice?.relationships?.order?.data?.id;

  return {
    id: invoice.id,
    invoiceNumber: invoice.attributes.invoiceNumber,
    orderId: orderId,
    totals: {
      grandTotal: invoice.attributes.grandTotal,
      subtotal: invoice.attributes.subtotal,
      totalTax: invoice.attributes.totalTax,
      shipping: invoice.attributes.shippingAmountInclTax,
      totalPaid: invoice.attributes.totalPaid,
      totalDue: invoice.attributes.totalDue
    },
    invoicedAtDate: invoice.attributes.invoicedAt,
    dueDate: invoice.attributes.invoiceDueDate,
    shippingAddress: {
      ...shippingAddress.attributes,
      country: shippingAddress.relationships.country.data.id
    },
    billingAddress: {
      ...billingAddress.attributes,
      country: billingAddress.relationships.country.data.id
    },
    items: formattedInvoiceItems
  };
}

export async function getInvoicesWidget() {
  const token = await getAuthToken();

  if (!token) {
    return null;
  }

  const customerData = await getCustomerData();
  const companyId = customerData ? JSON.parse(customerData).companyId : '';

  if (!companyId) {
    return null;
  }

  const res = await fetch(
    `${apiEndpoint}/marelloinvoices?filter[company]=${companyId}&fields[marelloinvoices]=invoiceNumber,invoiceDueDate,invoicedAt,grandTotal,totalDue&page[number]=1&page[size]=10&sort=-id`,
    {
      method: 'GET',
      headers: {
        'Content-Type': 'application/vnd.api+json',
        Authorization: `Bearer ${token}`
      }
    }
  );

  const invoicesJSON = await res.json();

  if (!invoicesJSON.data || invoicesJSON.data.length === 0) {
    return null;
  }

  const invoices = invoicesJSON.data;

  const formattedInvoices = invoices.map((invoice: any) => {
    return {
      id: invoice.id,
      invoiceNumber: invoice.attributes.invoiceNumber,
      grandTotal: invoice.attributes.grandTotal,
      invoicedAt: invoice.attributes.invoicedAt,
      dueDate: invoice.attributes.invoiceDueDate,
      totalDue: invoice.attributes.totalDue
    };
  });

  const filteredInvoices = formattedInvoices.filter((invoice: any) => Number(invoice.totalDue) > 0);

  return filteredInvoices;
}

export async function getOrderedProducts({
  page,
  pageSize
}: {
  page?: string | number;
  pageSize?: string | number;
}) {
  const token = await getAuthToken();
  if (!token) {
    return {
      products: [],
      totalCount: 0
    };
  }
  const customerData = await getCustomerData();
  const email = customerData ? JSON.parse(customerData).emailLowercase : '';
  const salesChannelDetails = await getSalesChannelDetails();
  const organization = salesChannelDetails?.organization;

  if (!email) {
    return {
      products: [],
      totalCount: 0
    };
  }

  const res = await fetch(
    `${apiEndpoint}/marelloorders?filter[customer]=${email}&filter[salesChannel]=${saleschannel}&fields[marelloorderitems]=productSku&fields[marelloorders]=items&include=items&page[number]=1&page[size]=100&sort=id`,
    {
      method: 'GET',
      headers: {
        'Content-Type': 'application/vnd.api+json',
        Authorization: `Bearer ${token}`
      }
    }
  );

  if (!res.ok) {
    return {
      products: [],
      totalCount: 0
    };
  }

  const ordersResponse = await res.json();
  const ordersData = ordersResponse?.data || [];
  const ordersIncluded = ordersResponse?.included || [];
  const orderedProductsSkuList = ordersIncluded.map((item: any) => {
    return item.type === 'marelloorderitems' ? item.attributes.productSku : null;
  });

  const uniqueOrderedProductsSkuList = Array.from(new Set(orderedProductsSkuList)).filter(
    (sku) => sku !== null
  );

  if (uniqueOrderedProductsSkuList.length === 0) {
    return {
      products: [],
      totalCount: 0
    };
  }
  const totalCount = uniqueOrderedProductsSkuList.length;

  const productRes = await fetch(
    `${apiEndpoint}/marellofrontendproducts?filter[id]=${uniqueOrderedProductsSkuList}&filter[organization]=${organization}&filter[saleschannels]=${saleschannel}&fields[marellofrontendproducts]=frontendData&page[number]=${page}&page[size]=${pageSize}&sort=id`,
    {
      method: 'GET',
      headers: {
        'Content-Type': 'application/vnd.api+json',
        'X-include': 'noHateoas;totalCount',
        Authorization: `Bearer ${token}`
      }
    }
  );

  const productResData = await productRes.json();

  const products = productResData?.data || [];

  const productsWithMappedImages = products?.map((product: any) => {
    const mappedImage = product.attributes.frontendData.image.media_url
      ? domain + product.attributes.frontendData.image.media_url
      : null;

    return {
      id: product.id,
      ...product.attributes.frontendData,
      image: {
        media_url: mappedImage ? mappedImage : null
      }
    };
  });

  return {
    products: productsWithMappedImages ? productsWithMappedImages : [],
    totalCount: totalCount ? totalCount : 0
  };
}

export async function getShipmentsWidget() {
  const token = await getAuthToken();

  if (!token) {
    return [];
  }

  const customerData = await getCustomerData();
  const companyId = customerData ? JSON.parse(customerData).companyId : '';
  const salesChannelData = await getSalesChannelDetails();
  const organization = salesChannelData?.organization;

  if (!companyId) {
    return [];
  }

  const res = await fetch(
    `${apiEndpoint}/marelloallocations?filter[company]=${companyId}&fields[marelloallocations]=shipment&include=shipment,shipment.trackingInfo&page[number]=1&page[size]=10&sort=id`,
    {
      method: 'GET',
      headers: {
        'Content-Type': 'application/vnd.api+json',
        Authorization: `Bearer ${token}`
      }
    }
  );

  if (!res.ok) {
    return [];
  }

  const allocationsResponse = await res.json();

  const allocationsData = allocationsResponse?.data || [];
  const allocationsIncluded = allocationsResponse?.included || [];
  const shipmentsData = allocationsIncluded.filter((item: any) => item.type === 'marelloshipments');

  if (shipmentsData.length === 0) {
    return [];
  }

  const trackingInfoData = allocationsIncluded.filter(
    (item: any) => item.type === 'marellotrackinginfos'
  );

  const formattedShipments = shipmentsData.map((shipment: any) => {
    const shipmentTrackingInfo = trackingInfoData.find(
      (tracking: any) => tracking.id === shipment.relationships.trackingInfo.data.id
    );
    return {
      shipment_id: shipment?.id,
      track_and_trace: shipmentTrackingInfo
        ? {
            code: shipmentTrackingInfo.attributes.trackingCode,
            url: shipmentTrackingInfo.attributes.trackTraceUrl
          }
        : null
    };
  });

  return formattedShipments;
}

export async function getBannersWidget() {
  const token = await getAuthToken();
  if (!token) {
    return null;
  }
  const customerData = await getCustomerData();
  const email = customerData ? JSON.parse(customerData).emailLowercase : '';
  const customerGroup = customerData ? JSON.parse(customerData).customerGroup : '';
  const salesChannelData = await getSalesChannelDetails();
  const organization = salesChannelData?.organization;

  if (!email) {
    return null;
  }

  const res = await fetch(
    `${apiEndpoint}/marellofrontendbanners?include=image&page[number]=1&page[size]=10&sort=-id`,
    {
      method: 'GET',
      headers: {
        'Content-Type': 'application/vnd.api+json',
        Authorization: `Bearer ${token}`
      }
    }
  );

  if (!res.ok) {
    return null;
  }

  const bannersResponse = await res.json();
  const bannersData = bannersResponse?.data || [];
  const includedData = bannersResponse?.included || [];

  if (bannersData.length === 0) {
    return null;
  }

  // Filter banners based on customer group
  const filteredBanners = bannersData.filter(
    (banner: any) =>
      banner.attributes.enabled &&
      (banner.relationships?.customerGroup?.data?.id === customerGroup ||
        !banner.relationships?.customerGroup?.data)
  );

  const banners = filteredBanners.map((banner: any) => {
    const imageData = banner.relationships.image.data
      ? includedData.find(
          (item: any) => item.id === banner.relationships.image.data.id && item.type === 'files'
        )
      : null;
    const image = imageData ? `${domain}${imageData.attributes.media_url}` : null;

    const link = banner.attributes.linkTo
      ? banner.attributes.linkTo === 'category'
        ? banner.relationships?.category?.data
          ? `/portal/catalog/${banner.relationships.category.data.id}`
          : ''
        : banner.attributes.linkTo === 'product'
          ? banner.relationships?.product?.data
            ? `/portal/product/${banner.relationships.product.data.id}`
            : ''
          : ''
      : '';

    return {
      id: banner.id,
      name: banner.attributes.name,
      link: link,
      image: image
    };
  });

  return banners;
}

// This is called from `app/api/revalidate.ts` so providers can control revalidation logic.
export async function revalidate(req: NextRequest): Promise<NextResponse> {
  return NextResponse.json({
    status: 200,
    message: 'This is currently not working and was never tested.',
    now: Date.now()
  });
}
