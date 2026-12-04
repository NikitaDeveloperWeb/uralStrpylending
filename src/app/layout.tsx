import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import StructuredData from "@/components/seo/StructuredData";
import CookieBanner from "@/components/ui/CookieBanner";
import PopupModal from "@/components/ui/PopupModal";

const inter = localFont({
  src: [
    { path: "../fonts/inter-regular.woff2", weight: "400", style: "normal" },
    { path: "../fonts/inter-medium.woff2", weight: "500", style: "normal" },
    { path: "../fonts/inter-bold.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://uralstroyderevo.ru"),
  title: {
    default: "УралСтройДерево — бани и каркасные дома в Златоусте",
    template: "%s | УралСтройДерево",
  },
  description:
    "Строим тёплые бани, каркасные дома, хозблоки и веранды в Златоусте и Челябинской области по скандинавским технологиям. Гарантия 10 лет, экологичные материалы, индивидуальный проект.",
  keywords: [
    "баня Златоуст",
    "каркасные дома Златоуст",
    "хозблок Златоуст",
    "веранда Златоуст",
    "скандинавские бани",
    "каркасные дома Челябинская область",
    "строительство бань",
    "деревянные дома",
    "УралСтройДерево",
  ],
  authors: [{ name: "УралСтройДерево" }],
  creator: "УралСтройДерево",
  publisher: "УралСтройДерево",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "ru_RU",
    siteName: "УралСтройДерево",
    title: "УралСтройДерево — бани и каркасные дома в Златоусте",
    description:
      "Строим тёплые бани, каркасные дома, хозблоки и веранды в Златоусте по скандинавским технологиям.",
    url: "https://uralstroyderevo.ru",
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "УралСтройДерево — бани и каркасные дома",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "УралСтройДерево — бани и каркасные дома в Златоусте",
    description:
      "Строим тёплые бани, каркасные дома, хозблоки и веранды в Златоусте по скандинавским технологиям.",
    images: ["/images/og-image.jpg"],
  },
  icons: {
    icon: "/favicon.svg",
    apple: "/favicon.svg",
  },
  // TODO: Добавьте Google verification code из Google Search Console
  // verification: {
  //   google: "your-google-verification-code",
  // },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ru" className={inter.variable}>
      <head>
        <StructuredData />
      </head>
      <body>{children}
        <CookieBanner />
        <PopupModal />
      </body>
    </html>
  );
}
