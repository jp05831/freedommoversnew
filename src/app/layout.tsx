import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Analytics from "@/components/Analytics";
import MobileContact from "@/components/MobileContact";
import { analyticsId } from "@/lib/analytics";

import { business } from "@/data/business";
import { businessGraph } from "@/lib/seo";
import { JsonLd } from "@/components/SeoContent";

export const metadata: Metadata = {
  metadataBase: new URL(business.url),
  title: { default: business.name, template: `%s | ${business.name}` },
  description: business.description,
  icons: { icon: "/favicon.png" },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || undefined,
    other: process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION
      ? { "msvalidate.01": process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION }
      : undefined,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="overflow-x-hidden">
      <body className="font-sans antialiased text-dark overflow-x-hidden pb-16 md:pb-0">
        <JsonLd nodes={businessGraph} />
        <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:z-[100] focus:bg-white focus:p-3">Skip to content</a>
        <Navbar />
        <main id="main-content" className="min-h-screen">{children}</main>
        <Footer />
        <MobileContact />
        {analyticsId && <Analytics />}
      </body>
    </html>
  );
}
