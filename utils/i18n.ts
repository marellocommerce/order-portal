import rawDe from '../locales/de.json';
import rawFr from '../locales/fr.json';
import rawEn from '../locales/en.json';
import rawEs from '../locales/es.json';
import rawNl from '../locales/nl.json';
import { flattenMessages } from './flattenMessages';

export const messages: any = {
  de: flattenMessages(rawDe),
  fr: flattenMessages(rawFr),
  en: flattenMessages(rawEn),
  es: flattenMessages(rawEs),
  nl: flattenMessages(rawNl)
};

export function getMessages(locale: string): Record<string, string> {
  return messages[locale] || messages.en;
}
