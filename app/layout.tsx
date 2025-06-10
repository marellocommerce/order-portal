import Navbar from 'components/layout/navbar';
import { Montserrat, Open_Sans } from 'next/font/google';
import { ensureStartsWith } from 'lib/utils';
import { ReactNode, Suspense } from 'react';
import './globals.css';
import { request } from 'http';
import { Toaster } from 'react-hot-toast';
import clsx from 'clsx';
import { getLocale, getSalesChannelDetails } from 'lib/marello';
import IntlProviderWrapper from 'components/IntlProviderWrapper';
import { getMessages } from 'utils/i18n';
import type { Metadata } from 'next';

const montserrat = Montserrat({
  subsets: ['latin'],
  variable: '--font-montserrat'
});

const openSans = Open_Sans({
  subsets: ['latin'],
  variable: '--font-open-sans'
});

export const viewport = {
  width: 'device-width',
  initialScale: 1
};

export async function generateMetadata(): Promise<Metadata> {
  const { name, portal_configuration } = await getSalesChannelDetails();
  const favicon = portal_configuration?.layout?.favicon;
  const { TWITTER_CREATOR, TWITTER_SITE, SITE_NAME } = process.env;
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL
    ? `https://${process.env.NEXT_PUBLIC_BASE_URL}`
    : 'http://localhost:3000';
  const twitterCreator = TWITTER_CREATOR ? ensureStartsWith(TWITTER_CREATOR, '@') : undefined;
  const twitterSite = TWITTER_SITE ? ensureStartsWith(TWITTER_SITE, 'https://') : undefined;

  return {
    metadataBase: new URL(baseUrl),
    icons: {
      icon: favicon ? `${process.env.MARELLO_STORE_DOMAIN}${favicon}` : '/icon.ico',
      apple: favicon ? `${process.env.MARELLO_STORE_DOMAIN}${favicon}` : '/icon.ico',
      shortcut: favicon ? `${process.env.MARELLO_STORE_DOMAIN}${favicon}` : '/icon.ico'
    },
    title: {
      default: name!,
      template: `%s | ${name}`
    },
    robots: {
      follow: true,
      index: true
    },
    ...(twitterCreator &&
      twitterSite && {
        twitter: {
          card: 'summary_large_image',
          creator: twitterCreator,
          site: twitterSite
        }
      })
  };
}

export default async function RootLayout({ children }: { children: ReactNode }) {
  const locale = await getLocale();
  const messages = getMessages(locale);
  const { portal_configuration } = await getSalesChannelDetails();
  const { layout } = portal_configuration || {};
  const { primary_color, secondary_color, tertiary_color } = layout || {};

  const styleVariables = {
    '--color-primary': primary_color || '#334155',
    '--color-secondary': secondary_color || '#fff',
    '--color-tertiary': tertiary_color || '#f0f0f0'
  } as React.CSSProperties;

  return (
    <html lang={locale} className={clsx(openSans.variable, montserrat.variable)}>
      <body className="font-sans font-light text-black" style={styleVariables}>
        <IntlProviderWrapper locale={locale} messages={messages}>
          <Suspense>
            <Toaster
              position="top-right"
              toastOptions={{
                duration: 2500,
                style: {
                  maxWidth: '400px',
                  background: '#fff'
                },
                success: {
                  style: {
                    background: '#f0fdf4'
                  }
                },
                error: {
                  style: {
                    background: '#fef2f2'
                  }
                }
              }}
            />
            <main>{children}</main>
          </Suspense>
        </IntlProviderWrapper>
      </body>
    </html>
  );
}
