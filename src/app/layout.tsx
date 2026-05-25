import type { Metadata, Viewport } from "next";
import "./globals.css";

import { siteDescription, siteName, siteTitle, siteUrl } from "./seo";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteTitle,
    template: `%s | ${siteName}`,
  },
  description: siteDescription,
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  applicationName: siteName,
  category: "travel",
  keywords: [
    "Oasis viagens",
    "agência de viagens premium",
    "consultoria de viagens",
    "roteiros personalizados",
    "passagens aéreas",
    "hotéis e resorts",
    "cruzeiros",
    "seguro viagem",
    "Curitiba",
  ],
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    url: "/",
    siteName,
    locale: "pt_BR",
    type: "website",
    images: [
      {
        url: "/og/oasis.png",
        width: 1200,
        height: 630,
        alt: "Oasis | Viagens Premium Planejadas",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: ["/og/oasis.png"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#07100f",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
