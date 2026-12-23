import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { ICON_NAMES } from "@/lib/icons";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"], display: "swap" });

// Material Symbols Rounded, subset to only the icons this page uses (Google requires alphabetical order).
const ICONS_URL =
  "https://fonts.googleapis.com/css2?family=Material+Symbols+Rounded:opsz,wght,FILL,GRAD@24,450,0..1,0&display=block&icon_names=" +
  [...ICON_NAMES].sort().join(",");

export const metadata: Metadata = {
  title: "GreenLane AI | Healthcare AI, Voice & Workflow Automation",
  description:
    "GreenLane AI connects healthcare communication, AI voice reception, WhatsApp, patient engagement, AI agents and workflow automation in one intelligent healthcare platform.",
  openGraph: {
    title: "GreenLane AI | Healthcare AI, Voice & Workflow Automation",
    description: "One intelligent platform for patient communication, AI agents and workflow automation in healthcare.",
    type: "website",
  },
  icons: {
    icon: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='9' fill='%230E7F59'/%3E%3Ctext x='16' y='22' font-size='18' font-family='Arial' font-weight='700' text-anchor='middle' fill='white'%3EG%3C/text%3E%3C/svg%3E",
  },
};

export const viewport: Viewport = {
  themeColor: "#0B2540",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={inter.variable}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link rel="stylesheet" href={ICONS_URL} />
      </head>
      <body className="bg-white text-slate font-sans antialiased">{children}</body>
    </html>
  );
}
