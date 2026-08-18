import type { Metadata } from "next";
import localFont from "next/font/local";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://leme-odontologia.vercel.app";

const display = localFont({
  src: [
    { path: "../node_modules/@fontsource/bodoni-moda/files/bodoni-moda-latin-400-normal.woff2", weight: "400" },
    { path: "../node_modules/@fontsource/bodoni-moda/files/bodoni-moda-latin-500-normal.woff2", weight: "500" },
  ],
  variable: "--font-display",
  display: "swap",
});
const body = localFont({
  src: [
    { path: "../node_modules/@fontsource/manrope/files/manrope-latin-400-normal.woff2", weight: "400" },
    { path: "../node_modules/@fontsource/manrope/files/manrope-latin-700-normal.woff2", weight: "700" },
  ],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Leme Odontologia | Implantes e Estética em Taubaté",
  description: "Implantes, estética e clínica geral em Taubaté e Tremembé. Agende sua avaliação na Leme Odontologia.",
  alternates: { canonical: siteUrl },
  openGraph: {
    title: "Leme Odontologia — Naturalidade, segurança e cuidado",
    description: "+1.000 sorrisos transformados em Taubaté e Tremembé.",
    type: "website",
    locale: "pt_BR",
    url: siteUrl,
    siteName: "Leme Odontologia",
    images: [{ url: "/images/leme-feed.png", width: 1399, height: 939 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Leme Odontologia — Naturalidade, segurança e cuidado",
    description: "+1.000 sorrisos transformados em Taubaté e Tremembé.",
    images: ["/images/leme-feed.png"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const schema = {
    "@context": "https://schema.org",
    "@type": ["Dentist", "MedicalBusiness"],
    name: "Leme Odontologia",
    url: siteUrl,
    image: `${siteUrl}/images/leme-feed.png`,
    telephone: "+55 12 99634-5460",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Avenida Francisco Barreto Leme, 633 — Vila São Geraldo",
      addressLocality: "Taubaté",
      addressRegion: "SP",
      addressCountry: "BR",
    },
    openingHoursSpecification: [
      { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "09:00", closes: "18:00" },
      { "@type": "OpeningHoursSpecification", dayOfWeek: "Saturday", opens: "09:00", closes: "13:00" },
    ],
    areaServed: ["Taubaté", "Tremembé"],
  };

  return (
    <html lang="pt-BR" className={`${display.variable} ${body.variable}`}>
      <head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      </head>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
