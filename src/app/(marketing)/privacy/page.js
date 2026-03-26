import { LegalDocPage } from "@/features/marketing/components/LegalDocPage";
import { privacyPage } from "@/features/marketing/content/legal-content";
import { siteConfig } from "@/config/site";

export const metadata = {
  title: privacyPage.title,
  description: `How ${siteConfig.name} collects, uses, and protects personal information.`,
};

export default function PrivacyPage() {
  return <LegalDocPage doc={privacyPage} />;
}
