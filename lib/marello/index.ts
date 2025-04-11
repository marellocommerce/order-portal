'use server';

import { headers } from 'next/headers';
import { NextRequest, NextResponse } from 'next/server';
import { revalidateTag } from 'next/cache';
import { TAGS } from 'lib/constants';
import {
  Categories,
  Product,
  CartItem,
  ProductToAdd,
  CartItemResponse,
  CartItemSuccess,
  CartItemError
} from './types';
import { cookies } from 'next/headers';
import { error } from 'console';

const domain = process.env.MARELLO_STORE_DOMAIN;
const apiEndpoint = `${domain}/api`;
const saleschannel = process.env.MARELLO_SALES_CHANNEL;

const getAuthToken = async () => {
  const cookie = await cookies().get('marello_token');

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
  const cookie = await cookies().get('customer_auth');

  return cookie ? cookie.value : null;
}

export async function getCustomerData() {
  const cookie = await cookies().get('customer_auth');

  return cookie ? cookie.value : null;
}

export async function authorizeUser(email: string) {
  const token = await getAuthToken();

  if (!token) {
    return { error: true, status: 401 };
  }
  const res = await fetch(
    `${apiEndpoint}/marellocustomers/${email}?fields[marellocompanies]=name,discountPercentage&include=company`,
    {
      method: 'GET',
      headers: {
        'Content-Type': 'application/vnd.api+json',
        Authorization: `Bearer ${token}`
      }
    }
  );

  const data = await res.json();

  if (res.ok) {
    const customerData = data?.data?.attributes;
    const customerEmail = data?.data?.id.toLowerCase();
    const companyData = data?.included?.find((item: any) => item.type === 'marellocompanies');

    const companyName = companyData ? companyData?.attributes?.name : '';
    const companyId = companyData ? companyData.id : '';
    const customerDiscount = companyData ? companyData.attributes?.discountPercentage : 0;

    cookies().set(
      'customer_auth',
      JSON.stringify({
        ...customerData,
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
    return { error: false, status: res.status };
  } else {
    return { error: true, status: res.status };
  }
}

const getSalesChannelData = async () => {
  const cookie = await cookies().get('sales_channel_details');
  if (cookie) {
    return cookie.value;
  }

  return '';
};

export async function getSalesChannelDetails() {
  const salesChannelData = await getSalesChannelData();

  const salesChannelDataJson = salesChannelData ? JSON.parse(salesChannelData) : '{}';
  return salesChannelDataJson;
}

// Function to merge product array with image path
async function mergeProductsWithIncluded(
  products: Product[],
  included: any[],
  salesChannelData: string,
  variantFields?: any
) {
  const localization = salesChannelData
    ? JSON.parse(salesChannelData)?.relationships?.localization?.data?.id
    : 'nl_NL';

  if (!included) return products; // If no images found

  const productIds = products.map((product: any) => product.id);
  const productPriceList = await getProductPrices(productIds);
  const productBalancedInventoryList = await getProductBalancedInventory(productIds);
  const productInventoryItemList = await getProductsInventoryItems(productIds);

  const productImages = included.filter((item: any) => item.type === 'files');
  const productLocalizations = included.filter(
    (item: any) => item.type === 'localizedfallbackvalues'
  );
  const filteredProductLocalizations = productLocalizations.filter(
    (item: any) => item.relationships.localization?.data?.id === localization
  );
  const productSuppliers = included.filter(
    (item: any) => item.type === 'marelloproductsupplierrelations'
  );

  return products.map((product) => {
    const productLocalization = filteredProductLocalizations.filter((item: any) =>
      product.relationships.names.data.find((name: any) => name.id === item.id)
    );
    const productPrices = productPriceList.find((price: any) => price.productId === product.id);
    const productBalancedInventory = productBalancedInventoryList.find(
      (inventory: any) => inventory.productId === product.id
    );
    const productInventoryItems = productInventoryItemList.find(
      (inventory: any) => inventory.productId === product.id
    );
    const productSuppliersData = productSuppliers.filter(
      (supplier: any) => supplier.relationships.product.data.id === product.id
    );

    const variantFieldValues = variantFields
      ? variantFields.reduce((acc: any, key: any) => {
          if (product.relationships[key] && product.relationships[key].data) {
            acc.push({ id: key, value: product.relationships[key].data.id });
          }
          return acc;
        }, [])
      : null;

    const image = productImages.find((img) => img.id === product?.relationships?.image?.data?.id);
    return {
      ...product,
      imagePath: image ? domain + image.attributes?.media_url : null,
      name:
        productLocalization.length > 0 && productLocalization[0].attributes.string
          ? productLocalization[0].attributes.string
          : product.attributes.denormalizedDefaultName,
      prices: productPrices,
      balancedInventory: productBalancedInventory,
      inventoryItem: productInventoryItems,
      suppliers: productSuppliersData,
      variantFieldValues: variantFieldValues
    };
  });
}

export async function getCartsForCustomer(email: string) {
  const token = await getAuthToken();

  if (!token) {
    return null;
  }
  const cartCookie = await cookies().get('cart')?.value;

  const cartId = cartCookie ? JSON.parse(cartCookie) : null;

  if (cartId) {
    return cartId;
  }

  const res = await fetch(
    `${apiEndpoint}/marelloshoppinglists?filter[customer]=${email}&page[number]=1&page[size]=100&sort=id`,
    {
      method: 'GET',
      headers: {
        'Content-Type': 'application/vnd.api+json',
        Authorization: `Bearer ${token}`
      }
    }
  );

  const cartsRes = await res.json();

  // // If no cart is found, create a new cart
  if (cartsRes.data.length === 0) {
    const newCart = await createCart(email);

    if (!newCart) {
      return false;
    }

    return true;
  }

  if (cartsRes.data && cartsRes.data.length > 0) {
    let cartId = '';
    let cartLabel = '';
    let carts = [];
    for (const cart of cartsRes.data) {
      carts.push({
        id: cart.id,
        label: cart.attributes.label,
        current: cart.attributes.current
      });
      if (cart.attributes.current === true) {
        cartId = cart.id;
        cartLabel = cart.attributes.label;
      }
    }

    cookies().set(
      'cart',
      JSON.stringify({
        cartId,
        cartLabel,
        carts
      }),
      {
        maxAge: 24 * 60 * 60,
        httpOnly: true
      }
    );

    return true;
  }

  return false;
}

export async function getCartDetails(cartId: string) {
  const token = await getAuthToken();

  if (!token) {
    return null;
  }

  const res = await fetch(`${apiEndpoint}/marelloshoppinglists/${cartId}?include=items`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/vnd.api+json',
      Authorization: `Bearer ${token}`
    }
  });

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

export async function createCart(cartName: string) {
  const token = await getAuthToken();

  if (!token) {
    return null;
  }

  const customerData = await getCustomerData();
  const email = customerData ? JSON.parse(customerData).emailLowercase : '';

  if (!email) {
    return null;
  }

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
          current: 1,
          label: cartName ? cartName : 'Shopping List'
        },
        relationships: {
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
    throw new Error('Failed to create a new cart. Please try again.');
  }

  const cartRes = await res.json();
  const currentCartCookie = cookies().get('cart')?.value;
  const currentCartData = currentCartCookie ? JSON.parse(currentCartCookie) : null;

  if (cartRes?.data?.id && currentCartData) {
    let cartId = cartRes?.data?.id;
    let cartLabel = cartName ? cartName : 'Shopping List';
    let currentCarts = currentCartData.carts;
    let newCarts = [{ id: cartId, label: cartName, current: true }];

    for (const cart of currentCarts) {
      newCarts.push({
        id: cart.id,
        label: cart.label,
        current: false
      });
    }

    cookies().set(
      'cart',
      JSON.stringify({
        cartId,
        cartLabel,
        carts: newCarts
      }),
      {
        maxAge: 24 * 60 * 60,
        httpOnly: true
      }
    );

    return true;
  } else if (cartRes.data?.id && !currentCartData) {
    cookies().set(
      'cart',
      JSON.stringify({
        cartId: cartRes.data.id,
        cartLabel: 'Shopping List',
        carts: [
          {
            id: cartRes.data.id,
            label: 'Shopping List',
            current: true
          }
        ]
      }),
      {
        maxAge: 24 * 60 * 60,
        httpOnly: true
      }
    );

    return true;
  }

  return false;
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

  const currentCartCookie = cookies().get('cart')?.value;
  const currentCartData = currentCartCookie ? JSON.parse(currentCartCookie) : null;

  if (currentCartData) {
    let currentCartId = currentCartData.cartId;
    let cartLabel = currentCartData.cartLabel;
    let carts = [];
    for (const cart of currentCartData.carts) {
      if (cart.id !== cartId) {
        carts.push({
          id: cart.id,
          label: cart.label,
          current: cart.current
        });
      }
    }

    cookies().set(
      'cart',
      JSON.stringify({
        cartId: currentCartId,
        cartLabel,
        carts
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

export async function updateCart(id: string, label: string, current: boolean) {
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
          label: label
        }
      }
    })
  });

  if (!res.ok) {
    throw new Error('Failed to update the cart. Please try again.');
  }

  const cartResp = await res.json();
  const currentCartCookie = cookies().get('cart')?.value;
  const currentCartData = currentCartCookie ? JSON.parse(currentCartCookie) : null;

  if (cartResp?.data && currentCartData) {
    let cartId = current ? cartResp.data.id : currentCartData.cartId;
    let cartLabel = current ? cartResp?.data?.attributes.label : currentCartData.cartLabel;
    let carts = [];
    for (const cart of currentCartData.carts) {
      carts.push({
        id: cart.id,
        label: cart.id === id ? label : cart.label,
        current: current && cart.id === id ? true : current ? false : cart.current
      });
    }

    cookies().set(
      'cart',
      JSON.stringify({
        cartId,
        cartLabel,
        carts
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

  let cartCookie = cookies().get('cart')?.value;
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
      if (!res.ok) {
        return {
          error: true,
          productId,
          status: res.status
        };
      }
      return {
        error: false,
        productId,
        status: res.status
      };
    })
  );

  // Type guards (optional but helps TS inference)
  const isError = (item: CartItemSuccess | CartItemError): item is CartItemError => item.error;
  const isSuccess = (item: CartItemSuccess | CartItemError): item is CartItemSuccess => !item.error;

  const errors = data.filter(isError);
  const cartItems = data.filter(isSuccess);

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

export async function getCollectionProducts({
  collection,
  reverse,
  sortKey
}: {
  collection: string;
  reverse?: boolean;
  sortKey?: string;
}) {
  const token = await getAuthToken();

  if (!token) {
    return [];
  }

  const salesChannelData = await getSalesChannelData();

  const res = await fetch(
    `${apiEndpoint}/marellocategories/${collection}/products?filter[saleschannels]=${saleschannel}&include=names,image,suppliers&page[number]=1&page[size]=20&sort=id`,
    {
      method: 'GET',
      headers: {
        'Content-Type': 'application/vnd.api+json',
        Authorization: `Bearer ${token}`
      }
    }
  );

  const products = await res.json();

  if (products.data.length > 0) {
    const productsWithMappedAttributes = await mergeProductsWithIncluded(
      products.data,
      products.included,
      salesChannelData
    );

    return productsWithMappedAttributes;
  }

  return [];
}

export async function getProduct(handle: string) {
  const token = await getAuthToken();
  const res = await fetch(
    `${apiEndpoint}/marelloproducts/${handle}?include=names,image,suppliers`,
    {
      method: 'GET',
      headers: {
        'Content-Type': 'application/vnd.api+json',
        Authorization: `Bearer ${token}`
      }
    }
  );
  const salesChannelData = await getSalesChannelData();

  const product = await res.json();

  if (!product.data) {
    return null;
  }

  const productVariantsId = product.data.relationships?.variants?.data
    ? product.data.relationships?.variants?.data?.id
    : null;
  const productVariantData = productVariantsId
    ? await getProductVariants(productVariantsId)
    : { variantProducts: [] };

  const productWithIncluded: Product[] = await mergeProductsWithIncluded(
    [product.data],
    product.included,
    salesChannelData
  );

  return {
    product: productWithIncluded[0],
    variantData: productVariantData
  };
}

export async function getProductPrices(products: string[]) {
  const token = await getAuthToken();
  const customerData = await getCustomerData();
  const discountPercentage = customerData ? JSON.parse(customerData).discountPercentage : 0;

  const res = await fetch(
    `${apiEndpoint}/marelloassembledpricelists?filter[product]=${products}&page[size]=20&sort=id&page[number]=1&include=defaultPrice,specialPrice,msrpPrice`,
    {
      method: 'GET',
      headers: {
        'Content-Type': 'application/vnd.api+json',
        Authorization: `Bearer ${token}`
      }
    }
  );
  const productPriceList = await res.json();

  const channelRes = await fetch(
    `${apiEndpoint}/marelloassembledchannelpricelists?filter[product]=${products}&filter[saleschannel]=marello_order_portal&page[size]=10&sort=id&page[number]=1&include=defaultPrice,specialPrice`,
    {
      method: 'GET',
      headers: {
        'Content-Type': 'application/vnd.api+json',
        Authorization: `Bearer ${token}`
      }
    }
  );

  const productChannelPriceList = await channelRes.json();

  const formattedProductPriceList = productPriceList.data.map((product: any) => {
    const productPrices = productPriceList.included.filter(
      (price: any) => price.relationships.product.data.id === product.relationships.product.data.id
    );
    const defaultPrice = productPrices.find(
      (price: any) => price.relationships.pricetype.data.id === 'default'
    );
    const specialPrice = productPrices.find(
      (price: any) => price.relationships.pricetype.data.id === 'special'
    );
    const msrpPrice = productPrices.find(
      (price: any) => price.relationships.pricetype.data.id === 'msrp'
    );

    return {
      productId: product.relationships.product.data.id,
      defaultPrice: discountPercentage
        ? ((100 - discountPercentage) / 100) * defaultPrice.attributes.value
        : defaultPrice.attributes.value,
      specialPrice: specialPrice ? specialPrice.attributes.value : null,
      msrpPrice: msrpPrice ? msrpPrice.attributes.value : null
    };
  });

  const formattedProductChannelPriceList = productChannelPriceList.data.map((product: any) => {
    const productPrices = productChannelPriceList.included.filter(
      (price: any) => price.relationships.product.data.id === product.relationships.product.data.id
    );
    const defaultPrice = productPrices.find(
      (price: any) => price.relationships.pricetype.data.id === 'default'
    );
    const specialPrice = productPrices.find(
      (price: any) => price.relationships.pricetype.data.id === 'special'
    );
    const msrpPrice = productPrices.find(
      (price: any) => price.relationships.pricetype.data.id === 'msrp'
    );

    return {
      productId: product.relationships.product.data.id,
      defaultPrice: defaultPrice.attributes.value,
      specialPrice: specialPrice ? specialPrice.attributes.value : null,
      msrpPrice: msrpPrice ? msrpPrice.attributes.value : null
    };
  });

  const updatedProductPriceList = formattedProductPriceList.map((product: any) => {
    const channelPrice = formattedProductChannelPriceList.find(
      (channelProduct: any) => channelProduct.productId === product.productId
    );

    if (channelPrice) {
      // Override the prices if a match is found
      return {
        ...product,
        defaultPrice: channelPrice.defaultPrice || product.defaultPrice,
        specialPrice: channelPrice.specialPrice || product.specialPrice,
        msrpPrice: channelPrice.msrpPrice || product.msrpPrice
      };
    }

    // Return the original product if no match is found
    return product;
  });

  return updatedProductPriceList;
}

export async function getProductBalancedInventory(products: string[]) {
  const token = await getAuthToken();

  const res = await fetch(
    `${apiEndpoint}/marellobalancedinventorylevels?filter[product]=${products}&page[size]=20&sort=id&page[number]=1`,
    {
      method: 'GET',
      headers: {
        'Content-Type': 'application/vnd.api+json',
        Authorization: `Bearer ${token}`
      }
    }
  );

  const productBalancedInventory = await res.json();

  return productBalancedInventory.data.map((product: any) => {
    return {
      productId: product.relationships.product.data.id,
      quantity: product.attributes.balancedInventory
    };
  });
}

export async function getProductsInventoryItems(products: string[]) {
  const token = await getAuthToken();

  const res = await fetch(
    `${apiEndpoint}/marelloinventoryitems?filter[product]=${products}&page[size]=20&sort=id&page[number]=1&include=onHandPromise,dropShipPromise,backOrderPromise,preOrderPromise,orderOnDemandPromise,productUnit`,
    {
      method: 'GET',
      headers: {
        'Content-Type': 'application/vnd.api+json',
        Authorization: `Bearer ${token}`
      }
    }
  );

  const productInventoryItems = await res.json();
  const productInventoryItemsData = productInventoryItems.data;
  const productInventoryItemsIncluded = productInventoryItems.included;

  return productInventoryItemsData.map((inventoryItem: any) => {
    const onHandPromiseId = inventoryItem.relationships.onHandPromise.data?.id;
    const dropShipPromiseId = inventoryItem.relationships.dropShipPromise.data?.id;
    const backOrderPromiseId = inventoryItem.relationships.backOrderPromise.data?.id;
    const preOrderPromiseId = inventoryItem.relationships.preOrderPromise.data?.id;
    const orderOnDemandId = inventoryItem.relationships.orderOnDemandPromise.data?.id;
    const productUnitId = inventoryItem.relationships.productUnit.data?.id;

    const onHandPromise = onHandPromiseId
      ? productInventoryItemsIncluded.find((item: any) => item.id === onHandPromiseId)
      : null;

    const dropShipPromise = dropShipPromiseId
      ? productInventoryItemsIncluded.find((item: any) => item.id === dropShipPromiseId)
      : null;

    const backOrderPromise = backOrderPromiseId
      ? productInventoryItemsIncluded.find((item: any) => item.id === backOrderPromiseId)
      : null;

    const preOrderPromise = preOrderPromiseId
      ? productInventoryItemsIncluded.find((item: any) => item.id === preOrderPromiseId)
      : null;

    const orderOnDemandPromise = orderOnDemandId
      ? productInventoryItemsIncluded.find((item: any) => item.id === orderOnDemandId)
      : null;

    const productUnit = productUnitId
      ? productInventoryItemsIncluded.find((item: any) => item.id === productUnitId)
      : null;

    return {
      productId: inventoryItem.relationships.product.data.id,
      attributes: inventoryItem.attributes,
      onHandPromise: onHandPromise ? onHandPromise : null,
      dropShipPromise: dropShipPromise ? dropShipPromise : null,
      backOrderPromise: backOrderPromise ? backOrderPromise : null,
      preOrderPromise: preOrderPromise ? preOrderPromise : null,
      orderOnDemandPromise: orderOnDemandPromise ? orderOnDemandPromise : null,
      productUnit: productUnit ? productUnit : null
    };
  });
}

export async function getProductVariants(variantId: string) {
  const token = await getAuthToken();

  const res = await fetch(`${apiEndpoint}/marellovariants/${variantId}?include=descriptions`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/vnd.api+json',
      Authorization: `Bearer ${token}`
    }
  });

  const productVariants = await res.json();

  const productVariantsData = productVariants?.data;

  const productsRes = await fetch(
    `${apiEndpoint}/marellovariants/${variantId}/products?include=suppliers,descriptions`,
    {
      method: 'GET',
      headers: {
        'Content-Type': 'application/vnd.api+json',
        Authorization: `Bearer ${token}`
      }
    }
  );

  const variantProducts = await productsRes.json();

  if (!variantProducts) {
    return {
      variantProducts: []
    };
  }

  const variantFields = productVariantsData?.attributes?.variantFields;

  const salesChannelData = await getSalesChannelData();

  const productsWithMappedAttributes = await mergeProductsWithIncluded(
    variantProducts?.data,
    variantProducts?.included ? variantProducts?.included : [],
    salesChannelData,
    variantFields
  );

  return {
    variantProducts: productsWithMappedAttributes
  };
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
          ...ticketSourceData
        }
      }
    })
  });

  if (!res.ok) {
    throw new Error('Failed to submit the data. Please try again.');
  }

  return res.ok;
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

  if (!email) {
    return null;
  }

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
          shippingMethod: 'manual_shipping_3'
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
            price: 0,
            tax: 0,
            rowTotalInclTax: 0,
            rowTotalExclTax: 0,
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

export async function getCustomerOrders(email: string) {
  const token = await getAuthToken();

  if (!token) {
    return null;
  }

  const res = await fetch(
    `${apiEndpoint}/marelloorders?filter[customer]=${email}&fields[marelloaddresses]=street,city,postalCode,country&fields[marelloorders]=orderNumber,grandTotal,purchaseDate,shippingAddress,orderStatus&include=shippingAddress,orderStatus&page[number]=1&page[size]=10&sort=id`,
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

  if (!orderJSON.data) {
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

// This is called from `app/api/revalidate.ts` so providers can control revalidation logic.
export async function revalidate(req: NextRequest): Promise<NextResponse> {
  return NextResponse.json({
    status: 200,
    message: 'This is currently not working and was never tested.',
    now: Date.now()
  });
}
