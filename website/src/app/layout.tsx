import type { Metadata } from "next";
import { Space_Grotesk } from "next/font/google";
import "./globals.css";

// Body font - Space Grotesk from Google Fonts
const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
  title: "TENET | Modern Websites for Local Businesses",
  description:
    "Beautiful, mobile-friendly websites for local businesses. Built by students who care. Delivered in weeks, not months. Get more calls and customers with TENET.",
  keywords: [
    "website design",
    "local business",
    "web development",
    "affordable websites",
    "mobile responsive",
    "Bijapur",
  ],
  authors: [{ name: "TENET Team" }],
  openGraph: {
    title: "TENET | Modern Websites for Local Businesses",
    description:
      "Beautiful, mobile-friendly websites for local businesses. Built by students who care.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        {/* Clash Display from CDN - bold display font */}
        <link
          href="https://api.fontshare.com/v2/css?f[]=clash-display@700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body
        className={`${spaceGrotesk.variable} antialiased`}
        style={{ fontFamily: "var(--font-body)" }}
      >
        {children}
      </body>
    </html>
  );
}
