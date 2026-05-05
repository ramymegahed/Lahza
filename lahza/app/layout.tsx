import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: {
    default: 'Lahza — A Gift Made Just for You',
    template: '%s | Lahza',
  },
  description: 'Lahza is a personal digital gift platform. Create an unforgettable guided experience for the people you love.',
  keywords: ['digital gift', 'personal message', 'gift experience', 'lahza'],
  openGraph: {
    type: 'website',
    siteName: 'Lahza',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
