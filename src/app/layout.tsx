import type { Metadata } from 'next';
import './globals.css';
import Navbar from './components/Navbar';
import { Poppins, Roboto } from 'next/font/google'; // Kamu bisa pilih satu atau dua font

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-poppins',
});

const roboto = Roboto({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-roboto',
});

export const metadata: Metadata = {
  title: 'web-profile-susanto',
  description: 'next app web profile',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${poppins.variable} ${roboto.variable} antialiased font-poppins`}
      >
        <Navbar />
        <div>{children}</div>
      </body>
    </html>
  );
}
