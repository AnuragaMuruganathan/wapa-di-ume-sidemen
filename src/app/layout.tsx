import type { Metadata, Viewport } from "next";
import { Open_Sans, Playfair_Display } from "next/font/google";
import "./globals.css";

const display = Playfair_Display({ subsets: ["latin"], variable: "--font-display", display: "swap" });
const body = Open_Sans({ subsets: ["latin"], variable: "--font-body", display: "swap" });

export const metadata: Metadata = {
  title: "Wapa di Ume Sidemen | Boutique Resort in East Bali",
  description:
    "A five-star boutique resort on a Sidemen hillside, surrounded by rice fields with Mount Agung beyond. Suites, pool villas, dining, spa and village experiences in East Bali.",
  openGraph: {
    title: "Wapa di Ume Sidemen",
    description: "A five-star boutique resort among the rice fields of Sidemen, East Bali.",
    images: ["/img/og.jpg"],
    type: "website",
  },
};

export const viewport: Viewport = { themeColor: "#fdfaf6", width: "device-width", initialScale: 1 };

/* Plays on a fresh visit to the top of the page; deep links, back/forward and reduced motion go straight in. */
const INTRO = `try{var n=performance.getEntriesByType("navigation")[0];if(!location.hash&&!matchMedia("(prefers-reduced-motion: reduce)").matches&&!(n&&n.type==="back_forward"))document.documentElement.dataset.intro="on"}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${display.variable} ${body.variable}`}>
      <body>
        <script dangerouslySetInnerHTML={{ __html: INTRO }} />
        {children}
      </body>
    </html>
  );
}
