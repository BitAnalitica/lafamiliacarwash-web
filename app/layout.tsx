import type { Metadata, Viewport } from "next";
import { Space_Grotesk, DM_Sans } from "next/font/google";
import "./globals.css";
import { BIZ, SITE_URL } from "@/lib/info";
import { MotionProvider } from "@/components/MotionProvider";

const spaceGrotesk = Space_Grotesk({ variable: "--font-space-grotesk", subsets: ["latin"], display: "swap" });
const dmSans = DM_Sans({ variable: "--font-dm-sans", subsets: ["latin"], display: "swap" });

const title = "Detailing La Familia · Detallado automotriz y carwash en Comas, Lima";
const description =
  "Carwash/Detailing La Familia en Av. Metropolitana 809, Comas, Lima. Detallado automotriz, lavado de salón, tratamiento cerámico, corrección de pintura, faros y barniz, instalación de PPF y carwash. Todos los días de 9:00 a. m. a 10:00 p. m. Consulta por WhatsApp.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title,
  description,
  applicationName: BIZ.short,
  keywords: ["detailing Comas", "carwash Comas", "detallado automotriz Comas", "tratamiento cerámico Lima", "lavado de salón Comas", "PPF Lima", "Detailing La Familia"],
  alternates: { canonical: "/" },
  openGraph: { title, description, url: "/", type: "website", locale: "es_PE", siteName: BIZ.name },
  twitter: { card: "summary_large_image", title, description },
  robots: { index: true, follow: true },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = { themeColor: "#0D0F12", width: "device-width", initialScale: 1 };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "AutoWash",
  "@id": `${SITE_URL}/#negocio`,
  name: BIZ.name,
  alternateName: BIZ.short,
  description: "Detallado automotriz y carwash en Comas, Lima.",
  url: SITE_URL,
  image: `${SITE_URL}/images/hero.webp`,
  telephone: BIZ.phoneTel,
  address: {
    "@type": "PostalAddress",
    streetAddress: BIZ.street,
    addressLocality: BIZ.locality,
    addressRegion: "Lima",
    postalCode: BIZ.postalCode,
    addressCountry: BIZ.country,
  },
  geo: { "@type": "GeoCoordinates", latitude: BIZ.lat, longitude: BIZ.lng },
  hasMap: BIZ.maps,
  sameAs: [BIZ.instagram, BIZ.tiktok, BIZ.linktree],
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      opens: "09:00",
      closes: "22:00",
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-PE" className={`${spaceGrotesk.variable} ${dmSans.variable}`}>
      <body className="min-h-dvh">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
