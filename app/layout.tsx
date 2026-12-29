import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = {
  title: 'Muhammad Ali | Full Stack Developer',
  description: 'Muhammad Ali — Full Stack Developer building thoughtful web products with React, Next.js and Node.js.',
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
