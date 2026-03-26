"use client";

import { motion } from "framer-motion";
import { ctaContent } from "@/features/landing/data/landing-content";
import { fadeUp } from "@/config/animation";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export function CTASection() {
  const headingId = `${ctaContent.id}-heading`;

  return (
    <Section
      id={ctaContent.id}
      aria-labelledby={headingId}
      className="bg-background pb-20 md:pb-28"
    >
      <Container>
        <motion.div
          className="relative overflow-hidden rounded-3xl bg-brand px-8 py-14 text-center shadow-xl sm:px-12 md:py-16"
          {...fadeUp}
        >
          <div
            className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-accent/20 blur-3xl"
            aria-hidden
          />
          <div
            className="pointer-events-none absolute -bottom-20 -left-20 h-56 w-56 rounded-full bg-surface-mint/25 blur-3xl"
            aria-hidden
          />
          <div className="relative mx-auto max-w-2xl">
            <h2
              id={headingId}
              className="text-balance font-sans text-3xl font-bold tracking-tight text-white sm:text-4xl"
            >
              {ctaContent.title}
            </h2>
            <p className="mt-4 text-pretty text-lg text-white/85">
              {ctaContent.subtitle}
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button
                href={ctaContent.primaryCta.href}
                variant="secondary"
                size="lg"
                className="min-w-[200px]"
              >
                {ctaContent.primaryCta.label}
              </Button>
              <Button
                href={ctaContent.secondaryCta.href}
                variant="outline"
                size="lg"
                className="min-w-[200px] border-white/40 text-white hover:bg-white/10"
              >
                {ctaContent.secondaryCta.label}
              </Button>
            </div>
          </div>
        </motion.div>
      </Container>
    </Section>
  );
}
