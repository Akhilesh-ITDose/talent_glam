import { LegalDocPage } from "@/features/marketing/components/LegalDocPage";
import { termsPage } from "@/features/marketing/content/legal-content";
import { siteConfig } from "@/config/site";

export const metadata = {
  title: termsPage.title,
  description: `Terms governing use of the ${siteConfig.name} website and materials.`,
};

export default function TermsPage() {
  return <LegalDocPage doc={termsPage} />;
}
