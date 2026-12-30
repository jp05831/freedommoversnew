import type { Metadata } from "next";

export const metadata: Metadata = { title: "Enter Your Move Details", robots: { index: false, follow: true } };

export default function BookingStepLayout({ children }: { children: React.ReactNode }) {
  return children;
}
