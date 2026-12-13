import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { LocalBar } from "@/components/layout/LocalBar";
import { getAllArticles } from "@/lib/articles";
import { BASE_PATH, SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site";

const onest = localFont({
  src: "./fonts/onest.woff",
  variable: "--font-onest",
  weight: "100 900",
  display: "swap",
});

export const metadata: Metadata = {
  // Единственный источник адреса сайта — NEXT_PUBLIC_SITE_URL (см. site.config.mjs)
  metadataBase: new URL(`${SITE_URL}/`),
  title: {
    default: `${SITE_NAME} — сибирский медиапортал`,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  icons: {
    icon: [{ url: `${BASE_PATH}/favicon.svg`, type: "image/svg+xml" }],
  },
  alternates: {
    canonical: `${SITE_URL}/`,
    types: { "application/rss+xml": [{ url: `${SITE_URL}/rss.xml`, title: SITE_NAME }] },
  },
  openGraph: {
    type: "website",
    locale: "ru_RU",
    siteName: SITE_NAME,
    url: `${SITE_URL}/`,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const latest = getAllArticles().find((a) => !a.featured);
  return (
    <html lang="ru" className={`${onest.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-canvas text-ink">
        <LocalBar flash={latest ? { href: "/news/" + latest.slug + "/", title: latest.title } : undefined} />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
