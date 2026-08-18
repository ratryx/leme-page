import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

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
  metadataBase: new URL("https://lemeodontologia.com.br"),
  title: "Leme Odontologia | Implantes e Estética em Taubaté",
  description: "Implantes, estética e clínica geral em Taubaté e Tremembé. Agende sua avaliação na Leme Odontologia.",
  openGraph: {
    title: "Leme Odontologia — Naturalidade, segurança e cuidado",
    description: "+1.000 sorrisos transformados em Taubaté e Tremembé.",
    type: "website",
    locale: "pt_BR",
    images: [{ url: "/images/leme-feed.png", width: 1399, height: 939 }],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const schema = {
    "@context": "https://schema.org",
    "@type": ["Dentist", "MedicalBusiness"],
    name: "Leme Odontologia",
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
      <body>
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      </body>
    </html>
  );
}
