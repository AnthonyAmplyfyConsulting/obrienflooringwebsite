import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL('https://obriensflooring.com'),
  title: "O'Brien's Hardwood Flooring | Premium Wood Floors & Restoration",
  description: "O'Brien's Flooring delivers premium hardwood floor installation, dustless sanding, refinishing, and custom restoration in Easthampton, MA. Built to last since 2004.",
  keywords: [
    "hardwood flooring",
    "floor installation",
    "floor sanding",
    "floor refinishing",
    "floor repair",
    "wood restoration",
    "Easthampton MA",
    "O'Briens Flooring",
    "dustless sanding",
    "Pioneer Valley flooring"
  ],
  authors: [{ name: "O'Brien's Flooring" }],
  openGraph: {
    title: "O'Brien's Hardwood Flooring | Premium Wood Floors & Restoration",
    description: "O'Brien's Flooring delivers premium hardwood floor installation, dustless sanding, refinishing, and custom restoration in Easthampton, MA. Built to last since 2004.",
    url: "https://obriensflooring.com",
    siteName: "O'Brien's Flooring",
    images: [
      {
        url: "/obrien-logo.webp",
        width: 500,
        height: 500,
        alt: "O'Brien's Flooring Logo",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "O'Brien's Hardwood Flooring | Premium Wood Floors & Restoration",
    description: "O'Brien's Flooring delivers premium hardwood floor installation, dustless sanding, refinishing, and custom restoration in Easthampton, MA. Built to last since 2004.",
    images: ["/obrien-logo.webp"],
  },
};

export const viewport: Viewport = {
  themeColor: "#123D2A",
  width: "device-width",
  initialScale: 1,
};

// LocalBusiness Schema structured data for SEO and Chat Engine (GEO) indexing
const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "name": "O'Brien's Flooring",
  "image": "https://obriensflooring.com/obrien-logo.webp",
  "@id": "https://obriensflooring.com/#localbusiness",
  "url": "https://obriensflooring.com",
  "telephone": "(413) 538-8830",
  "priceRange": "$$",
  "address": {
    "@type": "PostalAddress",
    "addressLocality": "Easthampton",
    "addressRegion": "MA",
    "postalCode": "01027",
    "addressCountry": "US"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": 42.2665,
    "longitude": -72.669
  },
  "openingHoursSpecification": {
    "@type": "OpeningHoursSpecification",
    "dayOfWeek": [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday"
    ],
    "opens": "08:00",
    "closes": "17:00"
  },
  "sameAs": [
    "https://www.yelp.com/biz/o-brien-flooring-easthampton"
  ],
  "areaServed": [
    {
      "@type": "AdministrativeArea",
      "name": "Easthampton"
    },
    {
      "@type": "AdministrativeArea",
      "name": "Northampton"
    },
    {
      "@type": "AdministrativeArea",
      "name": "Granby"
    },
    {
      "@type": "AdministrativeArea",
      "name": "Westhampton"
    },
    {
      "@type": "AdministrativeArea",
      "name": "Pioneer Valley"
    },
    {
      "@type": "AdministrativeArea",
      "name": "Western Massachusetts"
    }
  ],
  "description": "O'Brien's Flooring delivers beautiful, premium hardwood floor installation, dustless sanding, refinishing, and historic restoration. Operating since 2004 in Easthampton, MA."
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
        />
        {children}
      </body>
    </html>
  );
}
