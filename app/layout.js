import './globals.css';
import ThemeProvider from './theme-provider';

const siteUrl = 'https://rainxstudio.com';
const siteName = 'Rainxstudio';
const title = 'Rainxstudio — Bangun Masa Depan Digitalmu';
const description = 'Rainxstudio: AI Agent, Bot WhatsApp, Website Landing Page & Full-Stack, Aplikasi Android, AI Consulting, dan Automasi Bisnis. Solusi digital untuk UMKM dan bisnis Indonesia.';

export const metadata = {
  title: {
    default: title,
    template: `%s — ${siteName}`,
  },
  description,
  keywords: [
    'AI Agent Indonesia',
    'Bot WhatsApp UMKM',
    'Jasa Website Landing Page',
    'Aplikasi Android Full-Stack',
    'AI Consulting Indonesia',
    'Automasi Bisnis',
    'Digital Agency Indonesia',
    'Pembuatan Bot WhatsApp',
    'Jasa AI Chatbot',
    'Solusi Digital UMKM',
    'Rainxstudio',
  ],
  authors: [{ name: 'Rainxstudio' }],
  creator: 'Rainxstudio',
  publisher: 'Rainxstudio',
  formatDetection: {
    telephone: true,
    email: true,
    address: true,
  },
  openGraph: {
    title,
    description,
    url: siteUrl,
    siteName,
    type: 'website',
    locale: 'id_ID',
    images: [
      {
        url: `${siteUrl}/og.png`,
        width: 1200,
        height: 630,
        alt: 'Rainxstudio — Bangun Masa Depan Digitalmu',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: [`${siteUrl}/og.png`],
    creator: '@rainxstudio',
  },
  icons: {
    icon: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><text y=".9em" font-size="90">✦</text></svg>',
    shortcut: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><text y=".9em" font-size="90">✦</text></svg>',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: '', // Add your Google Search Console verification code
  },
  alternates: {
    canonical: siteUrl,
  },
  other: {
    'application-name': siteName,
    'apple-mobile-web-app-title': siteName,
    'apple-mobile-web-app-capable': 'yes',
    'apple-mobile-web-app-status-bar-style': 'black-translucent',
    'theme-color': '#0a0a0f',
    'msapplication-TileColor': '#0a0a0f',
    'msapplication-TileImage': `${siteUrl}/ms-icon-144x144.png`,
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': `${siteUrl}/#organization`,
      name: siteName,
      url: siteUrl,
      description,
      foundingDate: '2025',
      contactPoint: {
        '@type': 'ContactPoint',
        telephone: '+62-812-3456-789',
        contactType: 'customer service',
        availableLanguage: ['Indonesian', 'English'],
      },
      sameAs: [
        'https://t.me/Rainxstudio',
        'https://wa.me/6282154359473',
      ],
    },
    {
      '@type': 'WebSite',
      '@id': `${siteUrl}/#website`,
      url: siteUrl,
      name: siteName,
      description,
      publisher: { '@id': `${siteUrl}/#organization` },
      inLanguage: 'id',
    },
    {
      '@type': 'ItemList',
      name: 'Produk Rainxstudio',
      url: `${siteUrl}/#products`,
      itemListElement: [
        {
          '@type': 'Product',
          name: 'BotKu — WhatsApp Business Bot',
          description: 'Bot WhatsApp untuk UMKM dengan AI auto-reply, order, dan laporan.',
          offers: {
            '@type': 'Offer',
            price: '200000',
            priceCurrency: 'IDR',
            availability: 'https://schema.org/InStock',
          },
        },
        {
          '@type': 'Product',
          name: 'Website Landing Page & Full-Stack',
          description: 'Pembuatan website landing page dan aplikasi web full-stack.',
          offers: {
            '@type': 'Offer',
            price: '500000',
            priceCurrency: 'IDR',
            availability: 'https://schema.org/InStock',
          },
        },
        {
          '@type': 'Product',
          name: 'AI Agent Custom',
          description: 'AI Agent custom untuk bisnis dengan integrasi multi-platform.',
          offers: {
            '@type': 'Offer',
            price: '800000',
            priceCurrency: 'IDR',
            availability: 'https://schema.org/InStock',
          },
        },
      ],
    },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="id" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {/* Preconnect to fonts */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body>
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
