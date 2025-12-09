import type { Metadata } from "next";
import { Inter } from "next/font/google"; // Use Inter instead of Geist
import "../globals.css";
import { NextIntlClientProvider } from 'next-intl';
import { getMessages } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { SubscriptionProvider } from '@/context/SubscriptionContext';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: "Humu tu",
  description: "Find who's single in your plot",
};

export default async function RootLayout({
  children,
  params
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!['en', 'sw'].includes(locale)) {
    notFound();
  }

  const messages = await getMessages();

  return (
    <html lang={locale}>
      <body className={inter.className}>
        <NextIntlClientProvider messages={messages}>
          <SubscriptionProvider>
            {children}
          </SubscriptionProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
