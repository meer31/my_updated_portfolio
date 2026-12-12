import type { Metadata, Viewport } from 'next';
import './globals.css';
import ClientShell from '@/components/ClientShell';
import { getSiteUrl, SITE_INFO } from '@/data/site';

const siteUrl = getSiteUrl();

export const viewport: Viewport = {
  themeColor: '#06141B',
  colorScheme: 'dark'
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: SITE_INFO.fullTitle,
    template: '%s'
  },
  description: SITE_INFO.description,
  applicationName: 'Zahid Ali Portfolio',
  authors: [{ name: SITE_INFO.name, url: siteUrl }],
  creator: SITE_INFO.name,
  publisher: SITE_INFO.company,
  keywords: [
    'Zahid Ali',
    'Zahid Ali Software Engineer',
    'Zahid Ali Flutter Developer',
    'Zahid Ali Portfolio',
    'Qodex Software',
    'Flutter Developer Pakistan',
    'Next.js Developer',
    'Full-Stack Software Engineer',
    'QUEST Nawabshah Software Engineering'
  ],
  alternates: {
    canonical: '/'
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/icon-48x48.png', sizes: '48x48', type: 'image/png' },
      { url: '/icon-96x96.png', sizes: '96x96', type: 'image/png' },
      { url: '/icon-144x144.png', sizes: '144x144', type: 'image/png' },
      { url: '/icon-192x192.png', sizes: '192x192', type: 'image/png' }
    ],
    shortcut: ['/favicon.ico'],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }]
  },
  manifest: '/site.webmanifest',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: siteUrl,
    siteName: 'Zahid Ali — Software Engineer',
    title: SITE_INFO.fullTitle,
    description: SITE_INFO.description,
    images: [
      {
        url: SITE_INFO.ogImagePath,
        width: 1376,
        height: 768,
        alt: 'Zahid Ali — Software Engineer & Product Builder'
      },
      {
        url: SITE_INFO.portraitPath,
        width: 1024,
        height: 1024,
        alt: 'Zahid Ali Portrait'
      }
    ]
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE_INFO.fullTitle,
    description: SITE_INFO.description,
    images: [SITE_INFO.ogImagePath]
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1
    }
  }
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${siteUrl}/#website`,
        url: siteUrl,
        name: 'Zahid Ali',
        alternateName: ['Zahid Ali Portfolio', 'Zahid Ali — Software Engineer'],
        description: SITE_INFO.description,
        publisher: { '@id': `${siteUrl}/#person` }
      },
      {
        '@type': 'Person',
        '@id': `${siteUrl}/#person`,
        name: SITE_INFO.name,
        url: siteUrl,
        image: {
          '@type': 'ImageObject',
          url: `${siteUrl}${SITE_INFO.portraitPath}`,
          width: 1024,
          height: 1024
        },
        jobTitle: SITE_INFO.jobTitle,
        worksFor: {
          '@type': 'Organization',
          name: SITE_INFO.company
        },
        alumniOf: {
          '@type': 'CollegeOrUniversity',
          name: 'Quaid-e-Awam University of Engineering, Science and Technology (QUEST), Nawabshah'
        },
        email: `mailto:${SITE_INFO.email}`,
        sameAs: [SITE_INFO.linkedin]
      }
    ]
  };

  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,400&family=Outfit:wght@500;600;700;800;900&family=Fira+Code:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body>
        <ClientShell>{children}</ClientShell>
      </body>
    </html>
  );
}
