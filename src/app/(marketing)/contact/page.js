import { contactPage } from "@/features/marketing/content/pages";
import { ContactForm } from "@/features/marketing/components/ContactForm";
import { Container } from "@/components/ui/Container";

export const metadata = {
  title: contactPage.title,
  description: contactPage.intro.slice(0, 155),
};

export default function ContactPage() {
  return (
    <div className="bg-background">
      <Container className="py-14 md:py-20">
        <div className="mx-auto grid max-w-5xl gap-12 lg:grid-cols-2 lg:gap-16">
          <header className="lg:pt-4">
            <h1 className="font-sans text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
              {contactPage.title}
            </h1>
            <p className="mt-6 text-pretty text-lg text-muted">{contactPage.intro}</p>
            <div className="mt-10 rounded-2xl border border-brand/10 bg-surface-mint/40 p-6 text-sm text-muted dark:border-white/10 dark:bg-brand-dark/25">
              <p className="font-medium text-foreground">Prefer email?</p>
              <p className="mt-2">
                Reach us at{" "}
                <a
                  href="mailto:hello@talentglam.example.com"
                  className="font-medium text-brand underline-offset-4 hover:underline dark:text-surface-mint"
                >
                  hello@talentglam.example.com
                </a>
              </p>
            </div>
          </header>
          <ContactForm />
        </div>
      </Container>
    </div>
  );
}
