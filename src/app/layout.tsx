import type { Metadata } from "next";
import Script from "next/script";
import "bootstrap/dist/css/bootstrap.min.css";
import "./globals.css";
import CookieNotice from "@/components/CookieNotice";
import { layoutContent, siteMetadata } from "@/data/site";

function getMetadataBase() {
  // Next metadata expects absolute URLs for social images when available.
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? process.env.VERCEL_URL;
  if (!siteUrl) {
    return undefined;
  }

  const normalizedSiteUrl = siteUrl.startsWith("http")
    ? siteUrl
    : `https://${siteUrl}`;

  try {
    return new URL(normalizedSiteUrl);
  } catch {
    return undefined;
  }
}

const metadataBase = getMetadataBase();
const socialImage = metadataBase
  ? new URL(siteMetadata.socialImagePath, metadataBase).toString()
  : undefined;

export const metadata: Metadata = {
  title: siteMetadata.title,
  description: siteMetadata.description,
  ...(metadataBase ? { metadataBase } : {}),
  openGraph: {
    title: siteMetadata.title,
    description: siteMetadata.description,
    type: "website",
    ...(socialImage ? { images: [socialImage] } : {}),
  },
  twitter: {
    card: "summary_large_image",
    title: siteMetadata.title,
    description: siteMetadata.description,
    ...(socialImage ? { images: [socialImage] } : {}),
  },
  icons: {
    icon: [
      {
        url: "/favicon/favicon-32x32.png",
        sizes: "32x32",
        type: "image/png",
      },
      {
        url: "/favicon/favicon-16x16.png",
        sizes: "16x16",
        type: "image/png",
      },
    ],
    apple: [{ url: "/favicon/apple-touch-icon.png" }],
    shortcut: ["/favicon/favicon.ico"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Apply the saved theme before React hydrates to avoid a light/dark flash on first paint.
  const themeInit = `
    (function() {
      try {
        var saved = localStorage.getItem('theme');
        var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        var theme =
          saved === 'light' || saved === 'dark'
            ? saved
            : (prefersDark ? 'dark' : 'light');
        document.documentElement.setAttribute('data-theme', theme);
      } catch (e) {}
    })();
  `;

  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased">
        <Script id="theme-init" strategy="beforeInteractive">
          {themeInit}
        </Script>
        {/* Skip link keeps keyboard navigation usable even with a sticky navbar. */}
        <a className="skip-link" href="#main">
          {layoutContent.skipToContentLabel}
        </a>
        {children}
        <CookieNotice />
      </body>
    </html>
  );
}
