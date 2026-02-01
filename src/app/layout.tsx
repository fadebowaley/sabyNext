import type { Metadata } from 'next';
import { Inter, Russo_One, Poppins } from 'next/font/google';
import './globals.css';
import './menu-theme.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const russo = Russo_One({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-russo',
  display: 'swap',
});

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-poppins',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'SABY - Complete Payment Solutions for all Businesses',
  description: 'The powerful payment platform designed to meet the needs of businesses of all sizes, enabling you to collect payments however you choose.',
  keywords: ['SABY', 'payment solutions', 'payment platform', 'business payments', 'payment gateway', 'Africa payments'],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${russo.variable} ${poppins.variable} font-sans`}>{children}</body>
    </html>
  );
}
