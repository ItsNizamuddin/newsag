import type { Metadata } from 'next';
import { Playfair_Display, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-jakarta',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'New Sag Door Step Tailor | Premium Bespoke Suits & Doorstep Tailoring in HSR Layout, Bengaluru',
  description: 'New Sag Door Step Tailor offers luxury bespoke suit tailoring, doorstep measurement services, custom attire, and precision fitting in HSR Layout, Bengaluru. Call 078999 66494.',
  keywords: ['New Sag Door Step Tailor', 'bespoke suits Bengaluru', 'doorstep tailor HSR Layout', 'custom suit tailoring Bengaluru', 'door step measurement HSR Layout', 'suit alterations Bengaluru'],
  metadataBase: new URL('https://newsagdoortailors.com'),
  icons: {
    icon: [
      { url: '/favicon.ico' },
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/favicon-32x32.png', type: 'image/png', sizes: '32x32' },
      { url: '/favicon-16x16.png', type: 'image/png', sizes: '16x16' }
    ],
    shortcut: '/favicon.png',
    apple: '/apple-touch-icon.png',
  },
  manifest: '/site.webmanifest',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    url: 'https://newsagdoortailors.com/',
    title: 'New Sag Door Step Tailor | Bespoke Suits & Doorstep Tailoring in Bengaluru',
    description: 'Master tailoring delivered directly to your doorstep in Bengaluru. Book your private measurement appointment today.',
    images: [{ url: '/logo.png', width: 500, height: 120, alt: 'New Sag Door Step Tailor HSR Layout Bengaluru' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'New Sag Door Step Tailor | Bespoke Suits & Doorstep Fitting Bengaluru',
    description: 'Master tailored suits delivered to your doorstep in HSR Layout, Bengaluru. Call 078999 66494.',
    images: ['/logo.png'],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ClothingStore',
    name: 'New Sag Door Step Tailor',
    image: 'https://newsagdoortailors.com/logo.png',
    description: 'Premium bespoke suit tailoring, doorstep measurement services, and hand-crafted apparel in HSR Layout, Bengaluru.',
    priceRange: '$$$',
    address: {
      '@type': 'PostalAddress',
      streetAddress: '42, 1st Cross Rd, near Newton public school, 7th Sector, HSR Layout',
      addressLocality: 'Bengaluru',
      addressRegion: 'Karnataka',
      postalCode: '560068',
      addressCountry: 'IN',
    },
    telephone: '+91-7899966494',
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        opens: '09:00',
        closes: '20:00',
      },
    ],
  };

  return (
    <html lang="en" className={`${playfair.variable} ${jakarta.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-sans bg-[#FAF9F6] text-[#0F172A] min-h-screen flex flex-col antialiased">
        <Header />
        <div className="flex-grow">{children}</div>
        <Footer />
      </body>
    </html>
  );
}
