import type { Metadata } from "next";
import "./globals.css";
import "./clinic.css";
import "./editorial.css";
import "./guide.css";
import {
  zlLinks, zlLocation, zlContact, zlScheduleSchema, ZL_WHATSAPP_NUMBER,
} from "@/components/zl-podologia/zlPodologiaContent";
import { display, sans } from "@/lib/fonts";
import {
  DEFAULT_OG_IMAGE_PATH,
  ORGANIZATION_JSON_LD,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_URL,
} from "@/lib/site";

// Keep each standalone page linked to the same physical clinic.
const clinic = {
  ...ORGANIZATION_JSON_LD,
  "@type": ["Organization", "HealthAndBeautyBusiness"],
  telephone: "+" + ZL_WHATSAPP_NUMBER,
  email: zlContact.email,
  hasMap: zlLinks.maps,
  sameAs: [zlLinks.instagram, zlLinks.facebook, zlLinks.linktree],
  address: {
    "@type": "PostalAddress",
    streetAddress: zlLocation.streetAddress,
    addressLocality: "Fortaleza",
    addressRegion: zlLocation.state,
    addressCountry: zlLocation.country,
    postalCode: zlLocation.zipcode,
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: zlLocation.latitude,
    longitude: zlLocation.longitude,
  },
  openingHoursSpecification: zlScheduleSchema.map(({ day, open, close }) => ({
    "@type": "OpeningHoursSpecification",
    dayOfWeek: day,
    opens: open,
    closes: close,
  })),
};

export const metadata: Metadata = {
  title: SITE_NAME,
  description: SITE_DESCRIPTION,
  metadataBase: new URL(SITE_URL),
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-48x48.png", sizes: "48x48", type: "image/png" },
      { url: "/favicon-192x192.png", sizes: "192x192", type: "image/png" },
    ],
    shortcut: [{ url: "/favicon.ico" }],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  manifest: "/site.webmanifest",
  openGraph: {
    title: SITE_NAME,
    description: SITE_DESCRIPTION,
    type: "website",
    url: "/",
    siteName: SITE_NAME,
    images: [
      {
        url: DEFAULT_OG_IMAGE_PATH,
        width: 1200,
        height: 630,
        alt: `${SITE_NAME} em Fortaleza`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_NAME,
    description: SITE_DESCRIPTION,
    images: [DEFAULT_OG_IMAGE_PATH],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" className={`${display.variable} ${sans.variable}`}>
      <body>
        {children}
        <script
          id="organization-jsonld"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(clinic).replace(/</g, "\\u003c"),
          }}
        />
      </body>
    </html>
  );
}
