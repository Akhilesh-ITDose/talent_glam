import { LegalDocPage } from "@/features/marketing/components/LegalDocPage";
import { cookiesPage } from "@/features/marketing/content/legal-content";
import { siteConfig } from "@/config/site";

export const metadata = {
  title: cookiesPage.title,
  description: `How ${siteConfig.name} uses cookies and similar technologies.`,
};

export default function CookiesPage() {
  return <LegalDocPage doc={cookiesPage} />;
}
