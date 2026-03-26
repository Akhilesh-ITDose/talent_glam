import { servicesPage } from "@/features/marketing/content/pages";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export const metadata = {
  title: servicesPage.title,
  description: servicesPage.intro.slice(0, 155),
};

export default function ServicesPage() {
  return (
    <div className="bg-background">
      <Container className="py-14 md:py-20">
        <header className="mx-auto max-w-3xl text-center">
          <h1 className="font-sans text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            {servicesPage.title}
          </h1>
          <p className="mt-6 text-pretty text-lg text-muted">{servicesPage.intro}</p>
        </header>

        <div className="mx-auto mt-16 max-w-3xl space-y-12">
          {servicesPage.sections.map((s) => (
            <section
              key={s.id}
              id={s.id}
              className="scroll-mt-28 rounded-2xl border border-brand/10 bg-surface-mint/30 p-8 dark:border-white/10 dark:bg-brand-dark/20 md:p-10"
            >
              <h2 className="font-sans text-2xl font-bold text-foreground">
                {s.heading}
              </h2>
              <p className="mt-4 text-muted leading-relaxed">{s.body}</p>
            </section>
          ))}
        </div>

        <div className="mt-14 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button href="/contact" size="lg">
            Start a conversation
          </Button>
          <Button href="/" variant="outline" size="lg">
            Back to home
          </Button>
        </div>
      </Container>
    </div>
  );
}
