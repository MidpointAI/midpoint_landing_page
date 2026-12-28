import type { Metadata, Viewport } from "next";
import { DM_Sans, Gelasio } from "next/font/google";
import { SiteChrome } from "@/components/site/site-chrome";
import "./globals.css";

const dmSans = DM_Sans({ variable: "--font-dm-sans", subsets: ["latin"], display: "swap" });

const gelasio = Gelasio({
  variable: "--font-gelasio",
  subsets: ["latin"],
  style: ["normal", "italic"],
  display: "swap",
});

const title = "Subcontractor Insurance Compliance for General Contractors | Midpoint";
const description =
  "Midpoint works directly with your subs and their agents. We check signed contracts, certificates and endorsements together and prepare your audit files.";

export const metadata: Metadata = {
  title,
  description,
  keywords: [
    "insurance compliance",
    "COI verification",
    "subcontractor insurance",
    "certificate of insurance",
    "construction insurance",
    "risk management",
    "general contractor compliance",
  ],
  authors: [{ name: "Midpoint" }],
  creator: "Midpoint",
  publisher: "Midpoint",
  metadataBase: new URL("https://midpointverified.com"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://midpointverified.com",
    siteName: "Midpoint",
    title,
    description,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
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
};

export const viewport: Viewport = { themeColor: "#f9f8f3" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-site className={`${dmSans.variable} ${gelasio.variable}`}>
      <body>
        <SiteChrome>{children}</SiteChrome>
      </body>
    </html>
  );
}
