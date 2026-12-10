import type { Metadata } from "next";
import BookingLayout from "@/components/BookingLayout";

export const metadata: Metadata = {
  robots: { index: false, follow: true },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <BookingLayout>{children}</BookingLayout>;
}
