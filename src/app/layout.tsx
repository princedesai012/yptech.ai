import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://yptech.ai";

export const viewport: Viewport = {
  themeColor: "#05070D",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "YPTECH.AI — Innovate. Automate. Grow.",
    template: "%s | YPTECH.AI",
  },
  description:
    "YPTECH.AI is a technology company building intelligent digital experiences, AI-powered solutions, automation systems, and scalable software products.",
  keywords: [
    "YPTECH.AI",
    "AI engineering",
    "AI agents",
    "software engineering",
    "business automation",
    "SaaS development",
    "digital products",
    "Next.js",
  ],
  authors: [{ name: "YPTECH.AI" }],
  creator: "YPTECH.AI",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "YPTECH.AI",
    title: "YPTECH.AI — We Engineer What's Next",
    description:
      "From intelligent AI solutions to powerful digital products, we turn complex challenges into technology that moves businesses forward.",
  },
  twitter: {
    card: "summary_large_image",
    title: "YPTECH.AI — Innovate. Automate. Grow.",
    description:
      "Intelligent digital experiences, AI-powered solutions, automation systems, and scalable software products.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} dark`}
    >
      <body className="min-h-screen bg-[#05070D] text-[#F5F8FF] antialiased selection:bg-[#1677FF]/35">
        {children}
      </body>
    </html>
  );
}
