import { createIntl, createIntlCache } from 'react-intl';
import { getMessages } from './i18n';

export async function getServerIntl(locale: string = 'en') {
  const messages = getMessages(locale);
  const cache = createIntlCache();
  const intl = createIntl({ locale, messages }, cache);
  return intl;
}
