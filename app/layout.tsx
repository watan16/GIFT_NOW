import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Gift Card Replacement | Digital Solutions',
  description: 'We build modern websites, mobile applications and business management systems.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
