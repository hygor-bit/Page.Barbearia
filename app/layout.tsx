import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://andreiadocorte.vercel.app"),
  title: "Andreia do Corte | Barbearia no Fazenda da Juta",
  description:
    "Cortes modernos, atendimento de qualidade e acabamento impecável. Agende seu horário com a Andreia do Corte, referência no Fazenda da Juta.",
  keywords: [
    "barbearia fazenda da juta",
    "corte masculino",
    "barbearia",
    "andreia do corte",
    "degradê",
    "corte social",
    "low fade",
  ],
  authors: [{ name: "Andreia do Corte" }],
  robots: "index, follow",
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "https://andreiadocorte.vercel.app",
    siteName: "Andreia do Corte",
    title: "Andreia do Corte | Barbearia no Fazenda da Juta",
    description:
      "Cortes modernos, atendimento de qualidade e acabamento impecável. Agende seu horário com a Andreia do Corte, referência no Fazenda da Juta.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Andreia do Corte — Barbearia no Fazenda da Juta",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Andreia do Corte | Barbearia no Fazenda da Juta",
    description:
      "Cortes modernos, atendimento de qualidade e acabamento impecável.",
    images: ["/og-image.jpg"],
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Oswald:wght@300;400;500;600;700&family=Inter:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "LocalBusiness",
              name: "Andreia do Corte",
              description:
                "Barbearia especializada em cortes masculinos no Fazenda da Juta.",
              areaServed: "Fazenda da Juta e região",
              telephone: "+55 11 99999-9999",
              url: "https://andreiadocorte.vercel.app",
              sameAs: [
                "https://instagram.com/andreiadocorte",
                "https://wa.me/5511999999999",
              ],
              openingHours: "Mo-Sa 09:00-19:00",
              priceRange: "$$",
            }),
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
