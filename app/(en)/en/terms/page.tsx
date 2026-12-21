import TermsPage, { termsMetadata } from "@/components/pages/TermsPage";

export const metadata = termsMetadata("EN");

export default function Page() {
  return <TermsPage lang="EN" />;
}
