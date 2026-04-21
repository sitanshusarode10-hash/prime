import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Prime Ice Pop — The Ultimate Freeze',
  description:
    'Hydrate with Prime Ice Pop. 834mg Electrolytes, 250mg BCAAs, 10% Coconut Water, Zero Sugar. The ultimate freeze for peak performance.',
};

import ScrollProgress from '@/components/ScrollProgress';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased">
        <ScrollProgress />
        {children}
      </body>
    </html>
  );
}
