import BookingPage, { bookingMetadata } from "@/components/pages/BookingPage";

export const metadata = bookingMetadata("PL");

export default function Page() {
  return <BookingPage lang="PL" />;
}
