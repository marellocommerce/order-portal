'use server';
import {
  editCustomerLanguage,
  getLocale,
  createCollection,
  removeCollection,
  addProductToCollection,
  removeProductFromCollection,
  updateCollection
} from 'lib/marello';
import { getServerIntl } from 'utils/getServerIntl';

export async function editLanguage(prevState: any, formData: FormData) {
  const langId = formData.get('language') as string;
  const langCode = formData.get('language-code') as string;
  const locale = await getLocale();
  const intl = await getServerIntl(locale);

  if (!langId || !langCode) {
    return {
      success: false,
      message: intl.formatMessage({
        id: 'language.noLanguageSelected',
        defaultMessage: 'No language selected'
      })
    };
  }

  try {
    await editCustomerLanguage(langId, langCode);

    return {
      success: true,
      message: intl.formatMessage({
        id: 'language.changed',
        defaultMessage: 'Language changed successfully'
      })
    };
  } catch (e) {
    return {
      success: false,
      message: intl.formatMessage({
        id: 'language.error',
        defaultMessage: 'Something went wrong choosing your language'
      })
    };
  }
}

export async function createNewCollection(prevState: any, formData: FormData) {
  const name = formData.get('name') as string;
  const description = formData.get('description') as string;
  const isPersonal = formData.get('isPersonal') === 'on';
  // isPersonal is a boolean, so we check if the value is 'on' to determine if it should be true
  // If the checkbox is not checked, isPersonal will be undefined, which is falsy
  // If the checkbox is checked, isPersonal will be 'on', which is truthy
  // We can safely convert it to a boolean by checking if it is 'on'

  const locale = await getLocale();
  const intl = await getServerIntl(locale);

  if (!name) {
    return {
      success: false,
      message: intl.formatMessage({
        id: 'collections.noName',
        defaultMessage: 'Collection name is required'
      })
    };
  }

  try {
    // Assuming createCollection is a function that creates a new collection
    const newCollection = await createCollection(name, description, isPersonal);

    return {
      success: true,
      id: newCollection.id,
      label: newCollection.label,
      collection: newCollection,
      message: intl.formatMessage({
        id: 'collections.created',
        defaultMessage: 'Collection created successfully'
      })
    };
  } catch (e) {
    return {
      success: false,
      message: intl.formatMessage({
        id: 'collections.error',
        defaultMessage: 'Something went wrong creating the collection'
      })
    };
  }
}

export async function updateCollectionAction(prevState: any, formData: FormData) {
  const collectionId = formData.get('collectionId') as string;
  const name = formData.get('name') as string;
  const description = formData.get('description') as string;
  const isPersonal = formData.get('isPersonal') === 'on'; // Uncomment if you want to use it
  const locale = await getLocale();
  const intl = await getServerIntl(locale);
  if (!collectionId || !name) {
    return {
      success: false,
      message: intl.formatMessage({
        id: 'collections.noCollectionOrName',
        defaultMessage: 'No collection or name provided'
      })
    };
  }

  try {
    // Assuming updateCollection is a function that updates an existing collection
    const updatedCollection = await updateCollection(collectionId, name, description, isPersonal);

    return {
      success: true,
      collection: updatedCollection,
      message: intl.formatMessage({
        id: 'collections.updated',
        defaultMessage: 'Collection updated successfully'
      })
    };
  } catch (e) {
    return {
      success: false,
      message: intl.formatMessage({
        id: 'collections.errorUpdating',
        defaultMessage: 'Something went wrong updating the collection'
      })
    };
  }
}

export async function deleteCollection(prevState: any, formData: FormData) {
  const collectionId = formData.get('collectionId') as string;
  const locale = await getLocale();
  const intl = await getServerIntl(locale);

  if (!collectionId) {
    return {
      success: false,
      message: intl.formatMessage({
        id: 'collections.noCollectionSelected',
        defaultMessage: 'No collection selected'
      })
    };
  }

  try {
    // Assuming deleteCollection is a function that deletes a collection
    await removeCollection(collectionId);

    return {
      success: true,
      message: intl.formatMessage({
        id: 'collections.deleted',
        defaultMessage: 'Collection deleted successfully'
      })
    };
  } catch (e) {
    return {
      success: false,
      message: intl.formatMessage({
        id: 'collections.error',
        defaultMessage: 'Something went wrong deleting the collection'
      })
    };
  }
}

export async function addToCollection(prevState: any, formData: FormData) {
  const collectionId = formData.get('collectionId') as string;
  const productId = formData.get('productId') as string;
  const collectionProducts = formData.get('collectionProducts') as string;
  const locale = await getLocale();
  const intl = await getServerIntl(locale);

  if (!collectionId || !productId) {
    return {
      success: false,
      message: intl.formatMessage({
        id: 'collections.noCollectionOrProductSelected',
        defaultMessage: 'No collection or product selected'
      })
    };
  }

  // Check if the product is already in the collection, if not, add it
  // if (collectionProducts.includes(productId)) {
  //   collectionProducts.push(productId);
  // }
  const collectionProductsArray = collectionProducts
    ? collectionProducts.split(',').map((id) => id.trim())
    : [];
  if (!collectionProductsArray.includes(productId)) {
    collectionProductsArray.push(productId);
  } else {
    return {
      success: true,
      message: intl.formatMessage({
        id: 'collections.productAdded',
        defaultMessage: 'Product added to collection successfully'
      })
    };
  }

  try {
    // Assuming addProductToCollection is a function that adds a product to a collection
    await addProductToCollection(collectionId, productId, collectionProductsArray);

    return {
      success: true,
      message: intl.formatMessage({
        id: 'collections.productAdded',
        defaultMessage: 'Product added to collection successfully'
      })
    };
  } catch (e) {
    return {
      success: false,
      message: intl.formatMessage({
        id: 'collections.errorAddingProduct',
        defaultMessage: 'Something went wrong adding the product to the collection'
      })
    };
  }
}

export async function removeFromCollection(prevState: any, formData: FormData) {
  const productId = formData.get('productId') as string;
  const collectionProductIds = formData.get('collectionProductIds') as string;
  const collectionId = formData.get('collectionId') as string;
  const locale = await getLocale();
  const intl = await getServerIntl(locale);

  if (!productId || !collectionProductIds) {
    return {
      success: false,
      message: intl.formatMessage({
        id: 'collections.noProductOrCollectionSelected',
        defaultMessage: 'No product or collection selected'
      })
    };
  }

  const collectionProductIdsArray = JSON.parse(collectionProductIds);
  const updatedCollectionProductIds = collectionProductIdsArray.filter(
    (id: { id: string }) => id.id !== productId
  );

  try {
    // Assuming removeProductFromCollection is a function that removes a product from a collection
    await removeProductFromCollection(
      collectionId,
      updatedCollectionProductIds.map((id: { id: string }) => id.id)
    );

    return {
      success: true,
      message: intl.formatMessage({
        id: 'collections.productRemoved',
        defaultMessage: 'Product removed from collection successfully'
      })
    };
  } catch (e) {
    return {
      success: false,
      message: intl.formatMessage({
        id: 'collections.errorRemovingProduct',
        defaultMessage: 'Something went wrong removing the product from the collection'
      })
    };
  }
}
