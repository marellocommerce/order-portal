import { headers } from 'next/headers';
import { NextRequest, NextResponse } from 'next/server';
import { revalidateTag } from 'next/cache';
import { OAuth2Client, OAuth2Fetch, OAuth2Token } from '@badgateway/oauth2-client';
import { TAGS } from 'lib/constants';
import { Categories, Product } from './types';
import { cookies } from 'next/headers';
import { getAuthToken } from '../../app/layout';

const domain = process.env.MARELLO_STORE_DOMAIN;
const apiEndpoint = `${domain}/api`;

// const client = new OAuth2Client({

//     // The base URI of your OAuth2 server
//     server: domain,

//     // OAuth2 client id
//     clientId: process.env.MARELLO_STOREFRONT_CLIENT_ID!,

//     // OAuth2 client secret. Only required for 'client_credentials', 'password'
//     // flows. Don't specify this in insecure contexts, such as a browser using
//     // the authorization_code flow.
//     clientSecret: process.env.MARELLO_STOREFRONT_CLIENT_SECRET,

//     // The following URIs are all optional. If they are not specified, we will
//     // attempt to discover them using the oauth2 discovery document.
//     // If your server doesn't have support this, you may need to specify these.
//     // you may use relative URIs for any of these.

//     // Token endpoint. Most flows need this.
//     // If not specified we'll use the information for the discovery document
//     // first, and otherwise default to /token
//     tokenEndpoint: '/oauth2-token',

//     // Authorization endpoint.
//     //
//     // You only need this to generate URLs for authorization_code flows.
//     // If not specified we'll use the information for the discovery document
//     // first, and otherwise default to /authorize
//     // authorizationEndpoint: '/oauth2-token/authorize',
//   });

//   const fetchWrapper = new OAuth2Fetch({
//     client: client,

//     /**
//      * You are responsible for implementing this function.
//      * it's purpose is to supply the 'initial' oauth2 token.
//      */
//     getNewToken: async () => {
//       const token = await getAuthToken();
//       const clientCredentials = client.clientCredentials();
//       console.log(clientCredentials);

// // console.log((await clientCredentials.clientCredentials()))
//       return  {
//         accessToken: token.access_token,
//         expiresAt: token.expires_in,
//         refreshToken: null
//       }

//       // Example
//       // return client.clientCredentials();

//       // Another example
//       // return client.authorizationCode.getToken({
//       //   code: '..',
//       //   redirectUri: '..',
//       // });

//       // You can return null to fail the process. You may want to do this
//       // when a user needs to be redirected back to the authorization_code
//       // endpoints.
//       return null;

//     },

//     /**
//      * Optional. This will be called for any fatal authentication errors.
//      */
//     onError: (err) => {
//         console.error(err);
//       // err is of type Error
//     }

//   });

const getAuthToken = async () => {
  console.log('hello');
  // 'use server';
  const cookie = await cookies().get('marello_token');
  if (cookie) {
    return cookie.value;
  }

  return null;
};

// Function to merge product array with image path
function mergeProductsWithImages(products: Product[], images: any[]) {
  if (!images) return products; // If no images found

  return products.map((product) => {
    const image = images.find((img) => img.id === product?.relationships?.image?.data?.id);
    if (image) {
      return { ...product, imagePath: image.attributes?.media_url };
    } else {
      return { ...product, imagePath: null }; // If image not found
    }
  });
}

export async function getCategories() {
  const token = await getAuthToken();

  const res = await fetch(`${apiEndpoint}/marellocategories`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/vnd.api+json',
      Authorization: `Bearer ${token}`
    }
  });

  const categories = await res.json();

  return categories;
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

  const res = await fetch(`${apiEndpoint}/marellocategories/${collection}/products?include=image`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/vnd.api+json',
      Authorization: `Bearer ${token}`
    }
  });

  const products = await res.json();

  const productsWithImages = mergeProductsWithImages(products.data, products.included);

  return productsWithImages;
}

export async function getProduct(handle: string) {
  const token = await getAuthToken();
  const res = await fetch(`${apiEndpoint}/marelloproducts/${handle}?include=image`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/vnd.api+json',
      Authorization: `Bearer ${token}`
    }
  });

  const product = await res.json();

  const productWithImages: Product[] = mergeProductsWithImages([product.data], product.included);

  // return NextResponse.json(categories);
  return productWithImages[0];
}

// This is called from `app/api/revalidate.ts` so providers can control revalidation logic.
export async function revalidate(req: NextRequest): Promise<NextResponse> {
  return NextResponse.json({
    status: 200,
    message: 'This is currently not working and was never tested.',
    now: Date.now()
  });
}
