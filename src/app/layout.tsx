import type { Metadata, Viewport } from 'next';
import { Bricolage_Grotesque, Geist } from 'next/font/google';
import './globals.css';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const bricolage = Bricolage_Grotesque({
  variable: '--font-bricolage',
  subsets: ['latin'],
  weight: ['200', '300', '400', '500', '600', '700', '800'],
});



export const viewport: Viewport = {
  themeColor: '#0D243B',
  viewportFit: 'cover',
};

export const metadata: Metadata = {
  metadataBase: new URL('https://yaanica.com'),
  title: 'Yaanica — Curated for the Deliberate',
  description: 'Curated jewelry for expressive souls.',
  openGraph: {
    title: 'Yaanica — Curated for the Deliberate',
    description: 'Curated jewelry for expressive souls.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Yaanica — Curated for the Deliberate',
    description: 'Curated jewelry for expressive souls.',
  },
};

import { CartProvider } from '@/components/CartContext';
import CartDrawer from '@/components/CartDrawer';
import CartButton from '@/components/CartButton';
import MotionConfigProvider from '@/components/MotionConfigProvider';

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${bricolage.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <MotionConfigProvider>
          <CartProvider>
            {children}
            <CartDrawer />
            <CartButton />
          </CartProvider>
        </MotionConfigProvider>
      </body>
    </html>
  );
}
