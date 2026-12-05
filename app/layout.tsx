import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Outfit, Caveat } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  variable: "--font-handwriting",
  weight: ["400", "600", "700"],
  display: "swap",
});

const siteDescription =
  "Kochuvila Solars provides reliable, high-performance rooftop solar, commercial solar, industrial arrays, and solar water heating solutions across Kerala. Sunlight today. Savings tomorrow.";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.kochuvilasolars.com"),
  alternates: {
    canonical: "/",
  },
  title: "Kochuvila Solars — Clean Energy, Brighter Tomorrow",
  description: siteDescription,
  keywords: [
    "solar energy",
    "Kochuvila Solars",
    "residential solar",
    "commercial rooftop solar",
    "solar water heating",
    "clean energy Kerala",
    "solar panel installation",
  ],
  authors: [{ name: "Kochuvila Solars" }],
  icons: {
    icon: "/logo/kochuvila-logo.png",
    shortcut: "/logo/kochuvila-logo.png",
    apple: "/logo/kochuvila-logo.png",
  },
  openGraph: {
    title: "Kochuvila Solars — Sunlight Today. Savings Tomorrow.",
    description: siteDescription,
    url: "https://www.kochuvilasolars.com",
    siteName: "Kochuvila Solars",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/logo/kochuvila-logo.png",
        width: 1254,
        height: 1254,
        type: "image/png",
        alt: "Kochuvila Solars Logo — Clean Energy, Brighter Tomorrow",
      },
    ],
  },
  twitter: {
    card: "summary",
    title: "Kochuvila Solars — Sunlight Today. Savings Tomorrow.",
    description: siteDescription,
    images: ["/logo/kochuvila-logo.png"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${plusJakarta.variable} ${outfit.variable} ${caveat.variable} scroll-smooth`}>
      <body className="min-h-screen bg-[#F5F9FD] text-[#0C233C] antialiased selection:bg-[#0F67B1] selection:text-white">
        {children}
      </body>
    </html>
  );
}
