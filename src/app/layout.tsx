import type { Metadata, Viewport } from "next";
import { Schibsted_Grotesk, Figtree } from "next/font/google";
import { THEME_INIT_SCRIPT } from "@/lib/themeScript";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MobileTabBar } from "@/components/layout/MobileTabBar";
import { PrefsApplier } from "@/components/ui/PrefsApplier";
import { PwaRegister } from "@/components/ui/PwaRegister";
import { ToastHost } from "@/components/ui/ToastHost";
import "./globals.css";

const display = Schibsted_Grotesk({ subsets: ["latin"], variable: "--font-display-face", display: "swap" });
const sans = Figtree({ subsets: ["latin"], variable: "--font-body-face", display: "swap" });

const DESCRIPTION = "FLIXZA – discover movies, TV series and anime in a calm, cinematic interface.";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: { default: "FLIXZA – Movies, TV & Anime", template: "%s · FLIXZA" },
  description: DESCRIPTION,
  applicationName: "FLIXZA",
  keywords: ["FLIXZA", "movies", "TV shows", "anime", "discovery"],
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icons/favicon.svg", type: "image/svg+xml" },
      { url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: [{ url: "/icons/apple-touch-icon.png", sizes: "180x180" }],
  },
  appleWebApp: { capable: true, title: "FLIXZA", statusBarStyle: "black-translucent" },
  openGraph: {
    type: "website",
    siteName: "FLIXZA",
    title: "FLIXZA – Movies, TV & Anime",
    description: DESCRIPTION,
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "FLIXZA" }],
  },
  twitter: { card: "summary_large_image", title: "FLIXZA", description: DESCRIPTION, images: ["/og.png"] },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  colorScheme: "dark light",
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#090b1f" },
    { media: "(prefers-color-scheme: light)", color: "#f6f5fd" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning className={`${display.variable} ${sans.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body>
        <a href="#main" className="skip-link">Skip to content</a>
        <Header />
        <main id="main" className="min-h-dvh">{children}</main>
        <Footer />
        <MobileTabBar />
        <ToastHost />
        <PrefsApplier />
        <PwaRegister />
      </body>
    </html>
  );
}
