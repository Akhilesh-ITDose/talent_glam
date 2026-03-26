import Link from "next/link";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { siteConfig } from "@/config/site";
import { footerLegal, legalRoutes } from "@/config/legal";
import { Container } from "@/components/ui/Container";


export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-auto bg-brand-dark text-white">
      <Container className="py-14 md:py-16">
        {/* <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <BrandLogo href="/" variant="footer" />
            <p className="mt-4 max-w-xs text-sm text-white/75">
              {siteConfig.description}
            </p>
          </div>
          <FooterColumn title="Product" links={siteConfig.footer.product} />
          <FooterColumn title="Company" links={siteConfig.footer.company} />
          <FooterColumn title="Legal" links={siteConfig.footer.legal} />
        </div> */}

        <div className="border-white/10">
          <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-surface-mint">
            {footerLegal.heading}
          </h2>

          <div className="mt-6 space-y-5 text-sm leading-relaxed text-white/70">
            <p>
              <span className="font-semibold text-white/90">
                © {year} {siteConfig.name}. {footerLegal.noticeLead}
              </span>{" "}
              {footerLegal.noticeBody}
            </p>
            <p>
              <span className="font-semibold text-white/90">Disclaimer.</span>{" "}
              {footerLegal.disclaimer}
            </p>
            <p className="text-xs text-white/55">{footerLegal.counselNote}</p>
          </div>

          <nav
            className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm font-medium"
            aria-label="Legal policies"
          >
            <Link
              href={"#"}
              className="text-white/85 transition-colors hover:text-accent"
            >
              Privacy
            </Link>
            <span className="text-white/35" aria-hidden>
              ·
            </span>
            <Link
              href={"#"}
              className="text-white/85 transition-colors hover:text-accent"
            >
              Terms
            </Link>
            <span className="text-white/35" aria-hidden>
              ·
            </span>
            <Link
              href={"#"}
              className="text-white/85 transition-colors hover:text-accent"
            >
              Cookies
            </Link>
          </nav>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row sm:items-center">
          <p className="text-sm text-white/55">
            {siteConfig.name} · {siteConfig.tagline}
          </p>
          <div className="flex gap-4">
            <a
              href={siteConfig.links.linkedin}
              className="text-sm text-white/70 transition-colors hover:text-accent"
              rel="noopener noreferrer"
              target="_blank"
            >
              LinkedIn
            </a>
            <a
              href={siteConfig.links.twitter}
              className="text-sm text-white/70 transition-colors hover:text-accent"
              rel="noopener noreferrer"
              target="_blank"
            >
              Twitter
            </a>
          </div>
        </div>
      </Container>
    </footer>
  );
}
