import { siteMetadata } from '@/data/site';

// Method getMetadataBase: Normalizes the deploy URL into an absolute base for social preview images.
export function getMetadataBase() {
  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL ?? process.env.VERCEL_URL ?? siteMetadata.siteUrl;

  const normalizedSiteUrl = siteUrl.startsWith('http') ? siteUrl : `https://${siteUrl}`;

  try {
    return new URL(normalizedSiteUrl);
  } catch {
    return undefined;
  }
}
