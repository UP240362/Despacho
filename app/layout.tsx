import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://defensajuridica.mx"),
  title: {
    default: "Defensa Jurídica | Despacho de Abogados en Aguascalientes",
    template: "%s | Defensa Jurídica",
  },
  description:
    "Despacho jurídico líder en Aguascalientes. Especialistas en derecho laboral, familiar, penal, civil y mercantil. Más de 20 años de experiencia. Lic. Sergio Vidal Galicia.",
  keywords: [
    "abogado en Aguascalientes",
    "despacho jurídico",
    "abogado laboral",
    "abogado familiar",
    "abogado penal",
    "abogado civil",
    "abogado mercantil",
    "Sergio Vidal Galicia",
    "defensa jurídica",
    "divorcios",
    "conciliación laboral",
    "defensa penal",
  ],
  authors: [{ name: "Sergio Vidal Galicia" }],
  creator: "Defensa Jurídica",
  publisher: "Defensa Jurídica",
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  openGraph: {
    type: "website",
    locale: "es_MX",
    url: "https://defensajuridica.mx",
    siteName: "Defensa Jurídica",
    title: "Defensa Jurídica | Despacho de Abogados en Aguascalientes",
    description:
      "Despacho jurídico líder en Aguascalientes. Especialistas en derecho laboral, familiar, penal, civil y mercantil.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Defensa Jurídica - Despacho de Abogados",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Defensa Jurídica | Despacho de Abogados en Aguascalientes",
    description:
      "Despacho jurídico líder en Aguascalientes. Especialistas en derecho laboral, familiar, penal, civil y mercantil.",
    images: ["/og-image.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" className={`${inter.variable} ${playfair.variable}`}>
      <body className="min-h-screen bg-[#0B0B0B] text-[#F5F5F5] antialiased">
        {children}
      </body>
    </html>
  );
}
