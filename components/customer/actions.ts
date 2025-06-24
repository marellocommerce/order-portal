'use server';
import { editCustomerLanguage, getLocale, createCollection, removeCollection } from 'lib/marello';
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
    const newCollection = await createCollection(name, description);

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
