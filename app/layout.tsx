import type { Metadata, Viewport } from "next";
import "./globals.css";

const baseUrl = process.env.SITE_URL ?? "http://localhost:3000";

export const viewport: Viewport = {
  themeColor: "#05070c",
  colorScheme: "dark",
};

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: "Elementa — the periodic table, in motion",
    template: "%s — Elementa",
  },
  description:
    "All 118 elements with their real properties, a 3D electron shell model on every element page, and the trends that connect them. Built with Next.js, Three.js and GSAP.",
  keywords: [
    "periodic table",
    "chemical elements",
    "atomic number",
    "electron configuration",
    "electronegativity",
    "atomic radius",
    "chemistry reference",
  ],
  authors: [{ name: "Ahmed Adel" }],
  alternates: { canonical: "/" },
  openGraph: {
    title: "Elementa — the periodic table, in motion",
    description:
      "All 118 elements, their properties, a 3D shell model each, and the trends that connect them.",
    url: "/",
    siteName: "Elementa",
    type: "website",
    locale: "en_EG",
  },
  twitter: {
    card: "summary_large_image",
    title: "Elementa — the periodic table, in motion",
    description: "All 118 elements, their properties and the trends that connect them.",
  },
  robots: { index: true, follow: true },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${baseUrl}/#website`,
      url: baseUrl,
      name: "Elementa",
      description: "A periodic table with real properties, 3D shell models and trends.",
      inLanguage: "en",
      publisher: { "@id": `${baseUrl}/#person` },
    },
    {
      "@type": "Person",
      "@id": `${baseUrl}/#person`,
      name: "Ahmed Adel",
      url: baseUrl,
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-background text-foreground">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
