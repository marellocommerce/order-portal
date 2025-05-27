'use client';

import { ReactNode } from 'react';
import { IntlProvider } from 'react-intl';

interface Props {
  locale: string;
  messages: Record<string, string>;
  children: ReactNode;
}

export default function IntlProviderWrapper({ locale, messages, children }: Props) {
  return (
    <IntlProvider locale={locale} messages={messages} defaultLocale="en">
      {children}
    </IntlProvider>
  );
}
