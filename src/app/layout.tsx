import type { Metadata, Viewport } from "next";
import type { CSSProperties } from "react";
import { Inter, JetBrains_Mono, Instrument_Serif } from "next/font/google";
import "./globals.css";
import { portfolio } from "@/config/portfolio";
import { asset } from "@/lib/utils";
import SmoothScroll from "@/components/ui/SmoothScroll";
import CustomCursor from "@/components/ui/CustomCursor";
import Navbar from "@/components/ui/Navbar";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains", display: "swap" });
const serif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-serif-display",
  display: "swap",
});

const { site, theme } = portfolio;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.title,
  description: site.description,
  authors: [{ name: site.name }],
  openGraph: {
    type: "website",
    url: site.url,
    title: site.title,
    description: site.description,
    siteName: site.name,
    images: site.ogImage ? [{ url: asset(site.ogImage) }] : undefined,
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
    images: site.ogImage ? [asset(site.ogImage)] : undefined,
  },
};

export const viewport: Viewport = {
  themeColor: theme.background,
  width: "device-width",
  initialScale: 1,
};

// Runs before first paint. Adds "js-motion" (animations on; animated elements
// may start hidden without a flash), or "reduce-motion" when the visitor's OS
// asks for reduced motion AND `motion.respectReducedMotion` is on in the config.
const respect = JSON.stringify(portfolio.motion.respectReducedMotion);
const motionScript = `try{var d=document.documentElement,r=${respect}&&matchMedia("(prefers-reduced-motion: reduce)").matches;d.classList.add(r?"reduce-motion":"js-motion")}catch(e){}`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const themeVars = {
    "--accent": theme.accent,
    "--accent-2": theme.accentSecondary,
    "--bg": theme.background,
  } as CSSProperties;

  return (
    <html
      lang={site.locale ?? "en"}
      style={themeVars}
      className={`${inter.variable} ${mono.variable} ${serif.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: motionScript }} />
      </head>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[10000] focus:bg-accent focus:px-4 focus:py-2 focus:text-black"
        >
          Skip to content
        </a>
        <SmoothScroll>
          <CustomCursor />
          <Navbar />
          {children}
        </SmoothScroll>
        <div aria-hidden className="grain pointer-events-none fixed inset-0 z-[9990] opacity-[0.035]" />
      </body>
    </html>
  );
}
