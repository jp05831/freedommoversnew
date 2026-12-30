import { PageData } from "@/components/StructuredData";
import BookingStart from "./BookingStart";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("Book a Move in Broward County", "Start a Freedom Moving booking request. Share the move address, date and destination so we can review your request.", "/book-online");

export default function BookingPage() {
  return <>
    <PageData metadata={metadata} breadcrumb="Book a move" />
    <BookingStart />
  </>;
}
