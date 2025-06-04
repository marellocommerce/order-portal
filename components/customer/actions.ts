'use server';

import { TAGS } from 'lib/constants';
import { editCustomerLanguage } from 'lib/marello';
import { redirect } from 'next/navigation';

export async function editLanguage(prevState: any, formData: FormData) {
  const langId = formData.get('language') as string;
  const langCode = formData.get('language-code') as string;

  if (!langId || !langCode) {
    return { success: false, message: 'No language selected' };
  }

  try {
    await editCustomerLanguage(langId, langCode);

    return { success: true, message: 'Language successfully changed' };
  } catch (e) {
    return { success: false, message: 'Something went wrong choosing your language' };
  }
}
