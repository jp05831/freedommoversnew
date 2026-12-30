import type { Metadata } from "next";

export const metadata: Metadata = { title: "Choose How to Continue", robots: { index: false, follow: true } };

export default function BookingStepLayout({ children }: { children: React.ReactNode }) {
  return children;
}
