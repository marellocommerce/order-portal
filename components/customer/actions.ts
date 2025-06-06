'use server';
import { editCustomerLanguage, getLocale } from 'lib/marello';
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
