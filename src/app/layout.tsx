import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Plus_Jakarta_Sans } from "next/font/google";
import { THEME_INIT_SCRIPT } from "@/lib/themeScript";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MobileTabBar } from "@/components/layout/MobileTabBar";
import { PrefsApplier } from "@/components/ui/PrefsApplier";
import { PwaRegister } from "@/components/ui/PwaRegister";
import { ToastHost } from "@/components/ui/ToastHost";
import "./globals.css";

const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-bricolage", display: "swap" });
const sans = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta", display: "swap" });

const DESCRIPTION = "FLIXZA – discover movies, TV series and anime in a cinematic neon-lit interface.";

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
    { media: "(prefers-color-scheme: dark)", color: "#07060c" },
    { media: "(prefers-color-scheme: light)", color: "#f7f5fc" },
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
