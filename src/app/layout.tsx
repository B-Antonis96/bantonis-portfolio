import type { Metadata } from "next";
import "bootstrap/dist/css/bootstrap.min.css";
import "./globals.css";
import CookieNotice from "@/components/layout/CookieNotice";
import { layoutContent, siteMetadata } from "@/data/site";

/////////////////////////////
//// ROOT METADATA HELPERS ///
/////////////////////////////

// Method getMetadataBase: Normalizes the deploy URL into an absolute base for metadata assets.
function getMetadataBase() {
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

// Block metadataUrls: Builds absolute preview images when a metadataBase is available.
const metadataBase = getMetadataBase();
const socialImage = metadataBase
  ? new URL(siteMetadata.socialImagePath, metadataBase).toString()
  : undefined;

///////////////////////
//// ROOT METADATA ///
///////////////////////

// Block metadata: Defines base SEO, social previews, and favicons for the full app.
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

///////////////////////////
//// ROOT LAYOUT COMPONENT ///
///////////////////////////

// Component RootLayout: Places global HTML, the theme-init script, skip link, and cookie notice.
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Block themeInit: Sets the right theme before hydration to avoid a light/dark flash.
  const themeInit = `
    (function() {
      try {
        var saved = localStorage.getItem('theme');
        var cookieTheme = document.cookie
          .split('; ')
          .find(function(row) { return row.indexOf('theme=') === 0; });
        var cookieValue = cookieTheme ? cookieTheme.split('=')[1] : null;
        var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        var theme =
          saved === 'light' || saved === 'dark'
            ? saved
            : (cookieValue === 'light' || cookieValue === 'dark')
              ? cookieValue
            : (prefersDark ? 'dark' : 'light');
        document.documentElement.setAttribute('data-theme', theme);
      } catch (e) {}
    })();
  `;

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInit }} />
      </head>
      <body className="antialiased">
        {/* Block skipLink: Keeps keyboard navigation usable with the fixed navigation bar. */}
        <a className="skip-link" href="#main">
          {layoutContent.skipToContentLabel}
        </a>
        {children}
        <CookieNotice />
      </body>
    </html>
  );
}
