/**
 * Central site configuration — swap for CMS or env-driven values later.
 */
export const siteConfig = {
  name: "TalentGlam",
  tagline: "Empowering careers. Elevating presence.",
  description:
    "TalentGlam helps organizations hire exceptional professionals—and equips those professionals to show up with confidence and credibility through staffing and image coaching.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://talentglam.example.com",
  locale: "en_US",
  links: {
    twitter: "https://twitter.com",
    linkedin: "https://linkedin.com",
    github: "https://github.com",
  },
  nav: [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    { label: "Services & Solutions", href: "/services" },
    { label: "Contact Us", href: "/contact" },
  ],
  footer: {
    product: [
      { label: "Services & Solutions", href: "/services" },
      { label: "Hiring", href: "/contact" },
      { label: "Coaching & Training", href: "/services#coaching" },
    ],
    company: [
      { label: "About Us", href: "/about" },
      { label: "Contact", href: "/contact" },
    ],
    legal: [
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms of Use", href: "/terms" },
      { label: "Cookie Policy", href: "/cookies" },
    ],
  },
};

export const defaultMetadata = {
  title: {
    default: `${siteConfig.name} — ${siteConfig.tagline}`,
    template: `%s · ${siteConfig.name}`,
  },
  description: siteConfig.description,
  metadataBase: new URL(siteConfig.url),
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: siteConfig.name,
    description: siteConfig.description,
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.name,
    description: siteConfig.description,
  },
  robots: {
    index: true,
    follow: true,
  },
};
