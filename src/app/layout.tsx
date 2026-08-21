import type { Metadata } from 'next';
import './globals.css';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { WhatsAppButton } from '@/components/WhatsAppButton';
import { MobileActionBar } from '@/components/MobileActionBar';

export const metadata: Metadata = {
  metadataBase: new URL('https://touchandglowsalon.com'),
  title: 'Touch & Glow Salon | Makeup, Hair, Skin & Beauty Academy in Hadapsar Pune',
  description: 'Touch & Glow Salon in Sasane Nagar, Hadapsar, Pune offers professional makeup, bridal makeup, hairstyling, skincare, nail services and a 1-month professional makeup course.',
  keywords: [
    'Touch & Glow Salon',
    'Makeup artist in Hadapsar',
    'Beauty parlour in Hadapsar',
    'Bridal makeup artist Hadapsar',
    'Makeup classes in Pune',
    'Makeup academy in Hadapsar',
    'Beauty salon Sasane Nagar',
    'Makeup course Pune',
    'Airbrush makeup Pune'
  ],
  authors: [{ name: 'Touch & Glow Salon' }],
  openGraph: {
    title: 'Touch & Glow Salon | Makeup, Hair, Skin & Beauty Academy in Hadapsar Pune',
    description: 'Professional Makeup, Hair, Beauty & Personal Grooming Services — All Under One Roof. 1 Month Certified Makeup Masterclass.',
    url: 'https://touchandglowsalon.com',
    siteName: 'Touch & Glow Salon',
    images: [
      {
        url: '/images/hero.jpg',
        width: 1200,
        height: 630,
        alt: 'Touch & Glow Salon Pune',
      },
    ],
    locale: 'en_IN',
    type: 'website',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BeautySalon',
    name: 'Touch & Glow Salon',
    image: 'https://touchandglowsalon.com/images/hero.jpg',
    telephone: '+918149712174',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'D4, 1st Floor, Savitri Shopping Complex, Kale Colony, Sasane Nagar',
      addressLocality: 'Hadapsar, Pune',
      addressRegion: 'Maharashtra',
      postalCode: '411028',
      addressCountry: 'IN',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 18.4872,
      longitude: 73.9281,
    },
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
      opens: '10:00',
      closes: '20:00',
    },
    priceRange: '₹₹',
  };

  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="bg-luxury-black text-ivory antialiased min-h-screen flex flex-col justify-between">
        <Navbar />
        <main className="flex-grow">{children}</main>
        <Footer />
        <WhatsAppButton />
        <MobileActionBar />
      </body>
    </html>
  );
}
