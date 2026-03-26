import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { legalRoutes } from "@/config/legal";
import { siteConfig } from "@/config/site";

export function LegalDocPage({ doc }) {
  return (
    <div className="bg-background">
      <Container className="max-w-3xl py-14 md:py-20">
        <nav className="text-sm text-muted" aria-label="Breadcrumb">
          <Link href="/" className="hover:text-brand dark:hover:text-surface-mint">
            Home
          </Link>
          <span className="mx-2 opacity-50" aria-hidden>
            /
          </span>
          <span className="text-foreground">{doc.title}</span>
        </nav>

        <header className="mt-8 border-b border-border pb-8">
          <h1 className="font-sans text-4xl font-bold tracking-tight text-foreground">
            {doc.title}
          </h1>
          <p className="mt-2 text-sm text-muted">Last updated: {doc.updated}</p>
          <p className="mt-6 text-base leading-relaxed text-muted">{doc.intro}</p>
        </header>

        <div className="mt-10 space-y-10">
          {doc.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="font-sans text-xl font-bold text-foreground">
                {section.heading}
              </h2>
              <ul className="mt-4 list-disc space-y-3 pl-5 text-sm leading-relaxed text-muted marker:text-brand dark:marker:text-accent">
                {section.body.map((para, idx) => (
                  <li key={idx}>{para}</li>
                ))}
              </ul>
            </section>
          ))}
        </div>

        <footer className="mt-16 border-t border-border pt-8 text-sm text-muted">
          <p>
            Related:{" "}
            <Link
              href={legalRoutes.privacy}
              className="font-medium text-brand underline-offset-4 hover:underline dark:text-surface-mint"
            >
              Privacy
            </Link>
            <span className="mx-2 opacity-40" aria-hidden>
              ·
            </span>
            <Link
              href={legalRoutes.terms}
              className="font-medium text-brand underline-offset-4 hover:underline dark:text-surface-mint"
            >
              Terms
            </Link>
            <span className="mx-2 opacity-40" aria-hidden>
              ·
            </span>
            <Link
              href={legalRoutes.cookies}
              className="font-medium text-brand underline-offset-4 hover:underline dark:text-surface-mint"
            >
              Cookies
            </Link>
          </p>
          <p className="mt-4">
            <Link
              href="/contact"
              className="font-medium text-brand underline-offset-4 hover:underline dark:text-surface-mint"
            >
              Contact {siteConfig.name}
            </Link>
          </p>
        </footer>
      </Container>
    </div>
  );
}
