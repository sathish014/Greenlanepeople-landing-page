import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { Inter } from "next/font/google";
import { ICON_NAMES } from "@/lib/icons";
import { LOCALES, getDictionary, hasLocale } from "@/lib/i18n";
import { SITE_URL } from "@/lib/site";
import "../globals.css";

// latin-ext covers Polish characters (ą, ę, ł, ś, ż …)
const inter = Inter({ variable: "--font-inter", subsets: ["latin", "latin-ext"], display: "swap" });

// Material Symbols Rounded, subset to only the icons this page uses (Google requires alphabetical order).
const ICONS_URL =
  "https://fonts.googleapis.com/css2?family=Material+Symbols+Rounded:opsz,wght,FILL,GRAD@24,450,0..1,0&display=block&icon_names=" +
  [...ICON_NAMES].sort().join(",");

// Appends the icon stylesheet, then reveals icons once the font has loaded (or after 3s as a fallback).
const ICONS_LOADER = `(function(){var d=document,s=function(){if(d.getElementById("ms-on"))return;var t=d.createElement("style");t.id="ms-on";t.textContent="html .ms{visibility:visible}";d.head.appendChild(t)},l=d.createElement("link");l.rel="stylesheet";l.href=${JSON.stringify(ICONS_URL)};l.onload=function(){(d.fonts&&d.fonts.load?d.fonts.load("24px \\"Material Symbols Rounded\\"","home"):Promise.resolve()).then(s,s)};l.onerror=s;d.head.appendChild(l);setTimeout(s,3000)})();`;

export function generateStaticParams() {
  return LOCALES.map((l) => ({ lang: l.code }));
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const t = (await getDictionary(lang)).meta;
  return {
    metadataBase: new URL(SITE_URL),
    title: t.title,
    description: t.description,
    alternates: { canonical: `/${lang}`, languages: Object.fromEntries(LOCALES.map((l) => [l.code, `/${l.code}`])) },
    openGraph: { title: t.title, description: t.description, type: "website", locale: lang },
    // GreenLane logo mark (public/icon-*.png, app/favicon.ico), made from public/images/greenlane-mark.png
    icons: {
      icon: [
        { url: "/icon-32.png", sizes: "32x32", type: "image/png" },
        { url: "/icon-48.png", sizes: "48x48", type: "image/png" },
        { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      ],
      apple: { url: "/apple-icon.png", sizes: "180x180" },
    },
  };
}

export const viewport: Viewport = {
  themeColor: "#0B2540",
  width: "device-width",
  initialScale: 1,
};

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  return (
    <html lang={lang} className={inter.variable}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* Icon font loads without blocking first paint; icons stay hidden until the font is ready */}
        <link rel="preload" as="style" href={ICONS_URL} />
        <style>{".ms{visibility:hidden}"}</style>
        <script dangerouslySetInnerHTML={{ __html: ICONS_LOADER }} />
        <noscript>
          <link rel="stylesheet" href={ICONS_URL} />
          <style>{".ms{visibility:visible}"}</style>
        </noscript>
      </head>
      <body className="bg-white text-slate font-sans antialiased">{children}</body>
    </html>
  );
}
