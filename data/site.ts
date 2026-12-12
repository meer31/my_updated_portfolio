/**
 * Resolves the canonical public URL for metadata, OpenGraph, sitemap, and structured data.
 * Uses NEXT_PUBLIC_SITE_URL when set (recommended once custom domain is connected),
 * or automatically falls back to Vercel's production/deployment URL.
 */
export function getSiteUrl(): string {
  const raw =
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : 'https://zahidali.dev');

  return raw.replace(/\/+$/, '');
}

export const SITE_INFO = {
  name: 'Zahid Ali',
  fullTitle: 'Zahid Ali — Software Engineer & Product Builder | Founder, Qodex Software',
  description:
    'Zahid Ali — Software Engineer passionate about building technology that makes a difference. Specializing in Flutter mobile development, software architecture, Next.js web platforms, and full-stack solutions.',
  email: 'zahidali0081507@gmail.com',
  whatsappNumber: '923110233091',
  whatsappDisplay: '+92 311 0233091',
  whatsappMessage: "Hi Zahid, I visited your portfolio and would like to discuss a project.",
  company: 'Qodex Software',
  jobTitle: 'Software Engineer & Product Builder',
  location: 'Pakistan',
  linkedin: 'https://www.linkedin.com/in/zahid-ali-7b000b2b3/',
  portraitPath: '/assets/images/about_user.jpg',
  ogImagePath: '/assets/images/hero_slate.jpg',
  iconPath: '/icon-192x192.png'
} as const;
