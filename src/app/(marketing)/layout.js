import { MainLayout } from "@/components/layout/MainLayout";

/**
 * Marketing shell — add routes here (e.g. /pricing) without auth chrome.
 * Future: `(app)` group for authenticated product UI.
 */
export default function MarketingLayout({ children }) {
  return <MainLayout>{children}</MainLayout>;
}
