import type { Metadata, Viewport } from 'next';
import { ThemeProvider } from '@/components/ThemeProvider';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import './globals.css';

export const metadata: Metadata = {
  title: 'Luxe Haven - Premium Hotel Booking | Luxury Accommodations',
  description: 'Experience timeless luxury at Luxe Haven. Book your dream stay with our premium rooms, world-class amenities, and exceptional hospitality.',
  keywords: ['hotel', 'luxury hotel', 'booking', 'accommodation', 'resort', 'vacation', 'luxury travel'],
  authors: [{ name: 'Luxe Haven' }],
  openGraph: {
    title: 'Luxe Haven - Premium Hotel Booking',
    description: 'Experience timeless luxury and unparalleled hospitality at Luxe Haven.',
    type: 'website',
    locale: 'en_US',
    siteName: 'Luxe Haven',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Luxe Haven - Premium Hotel Booking',
    description: 'Experience timeless luxury at Luxe Haven.',
  },
  robots: {
    index: true,
    follow: true,
  },
  verification: {
    google: 'google-site-verification-code',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#d4a650' },
    { media: '(prefers-color-scheme: dark)', color: '#0d1d2f' },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/manifest.json" />
      </head>
      <body className="min-h-screen flex flex-col text-selection">
        <ThemeProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
