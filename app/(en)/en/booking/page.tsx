import BookingPage, { bookingMetadata } from "@/components/pages/BookingPage";

export const metadata = bookingMetadata("EN");

export default function Page() {
  return <BookingPage lang="EN" />;
}
