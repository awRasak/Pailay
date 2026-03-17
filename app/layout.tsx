import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Pailay | Listen to music and make money',
  description: 'A music reward platform connecting listeners and artists.'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
