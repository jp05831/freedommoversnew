import type { Metadata } from "next";

export const metadata: Metadata = { title: "Shared Moving Quote", robots: { index: false, follow: false } };

export default function SharedQuoteLayout({ children }: { children: React.ReactNode }) {
  return children;
}
