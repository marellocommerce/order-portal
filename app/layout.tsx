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
  const { name } = await getSalesChannelDetails();
  const { TWITTER_CREATOR, TWITTER_SITE, SITE_NAME } = process.env;
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL
    ? `https://${process.env.NEXT_PUBLIC_BASE_URL}`
    : 'http://localhost:3000';
  const twitterCreator = TWITTER_CREATOR ? ensureStartsWith(TWITTER_CREATOR, '@') : undefined;
  const twitterSite = TWITTER_SITE ? ensureStartsWith(TWITTER_SITE, 'https://') : undefined;

  return {
    metadataBase: new URL(baseUrl),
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

  return (
    <html lang={locale} className={clsx(openSans.variable, montserrat.variable)}>
      <body className="font-sans font-light text-black">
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
