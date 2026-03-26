import { aboutPage } from "@/features/marketing/content/pages";
import { AboutProcessGraphic } from "@/features/marketing/components/AboutProcessGraphic";
import { siteConfig } from "@/config/site";
import { Container } from "@/components/ui/Container";

export const metadata = {
  title: aboutPage.title,
  description: aboutPage.story.slice(0, 155).trim(),
};

export default function AboutPage() {
  return (
    <div className="bg-background">
      <Container className="py-14 md:py-20">
        <header className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-accent">
            {aboutPage.title}
          </p>
          <h1 className="mt-3 text-balance font-sans text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            {aboutPage.sectionTitle}
          </h1>
        </header>

        <section
          className="mx-auto mt-14 max-w-3xl"
          aria-labelledby="about-story-heading"
        >
          <h2 id="about-story-heading" className="sr-only">
            Our story
          </h2>
          <p className="text-pretty text-center text-lg leading-relaxed text-muted md:text-xl">
            {aboutPage.story}
          </p>
        </section>

        <div className="mx-auto mt-16 grid max-w-5xl gap-8 md:grid-cols-2">
          <section
            className="rounded-2xl border border-brand/10 bg-card p-8 shadow-sm dark:border-white/10"
            aria-labelledby="about-mission"
          >
            <h2
              id="about-mission"
              className="text-lg font-semibold text-accent"
            >
              Mission
            </h2>
            <p className="mt-3 leading-relaxed text-foreground">
              {aboutPage.mission}
            </p>
          </section>
          <section
            className="rounded-2xl border border-brand/10 bg-card p-8 shadow-sm dark:border-white/10"
            aria-labelledby="about-vision"
          >
            <h2
              id="about-vision"
              className="text-lg font-semibold text-accent"
            >
              Vision
            </h2>
            <p className="mt-3 leading-relaxed text-foreground">
              {aboutPage.vision}
            </p>
          </section>
        </div>

        <section
          className="mx-auto mt-16 max-w-3xl"
          aria-labelledby="about-values"
        >
          <h2
            id="about-values"
            className="text-center font-sans text-2xl font-bold text-foreground"
          >
            Values
          </h2>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {aboutPage.values.map((item) => (
              <li
                key={item}
                className="rounded-xl border border-brand/10 bg-surface-mint/40 px-4 py-3 pl-5 text-foreground dark:border-white/10 dark:bg-brand-dark/20"
              >
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section
          className="mx-auto mt-16 max-w-3xl"
          aria-labelledby="about-difference"
        >
          <h2
            id="about-difference"
            className="text-center font-sans text-2xl font-bold text-foreground"
          >
            The TalentGlam Difference
          </h2>
          <ul className="mt-8 space-y-4">
            {aboutPage.difference.map((item) => (
              <li
                key={item}
                className="flex gap-3 border-l-4 border-accent bg-card px-5 py-4 text-foreground shadow-sm dark:bg-brand-dark/20"
              >
                <span className="shrink-0 text-accent" aria-hidden>
                  ✓
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        <section
          className="mx-auto mt-20 max-w-6xl"
          aria-labelledby="about-process"
        >
          <h2
            id="about-process"
            className="text-center font-sans text-2xl font-bold text-foreground md:text-3xl"
          >
            Our process
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-center text-sm text-muted md:text-base">
            Overview of how we partner with clients, candidates, and coaching
            participants.
          </p>
          <div className="mt-12">
            <AboutProcessGraphic process={aboutPage.process} />
          </div>
        </section>

        <p className="mx-auto mt-16 max-w-2xl text-center text-sm text-muted">
          {siteConfig.name} — {siteConfig.tagline}
        </p>
      </Container>
    </div>
  );
}
