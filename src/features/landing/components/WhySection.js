"use client";

import { motion } from "framer-motion";
import { whyContent } from "@/features/landing/data/landing-content";
import { motionViewport } from "@/config/animation";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";

const item = {
  hidden: { opacity: 0, x: -12 },
  show: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] },
  },
};

export function WhySection() {
  const headingId = `${whyContent.id}-heading`;

  return (
    <Section
      id={whyContent.id}
      aria-labelledby={headingId}
      className="bg-surface-mint/40 dark:bg-brand-dark/20"
    >
      <Container>
        <div className="mx-auto max-w-3xl">
          <h2
            id={headingId}
            className="text-center font-sans text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
          >
            {whyContent.title}
          </h2>
          <motion.ul
            className="mt-10 space-y-4"
            initial="hidden"
            whileInView="show"
            viewport={motionViewport}
            variants={{
              hidden: {},
              show: { transition: { staggerChildren: 0.08 } },
            }}
          >
            {whyContent.bullets.map((line) => (
              <motion.li
                key={line}
                variants={item}
                className="flex gap-3 rounded-xl border border-brand/10 bg-card px-5 py-4 text-base text-foreground shadow-sm dark:border-white/10"
              >
                <span
                  className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent/80 text-sm font-bold text-brand-dark"
                  aria-hidden
                >
                  ✓
                </span>
                <span>{line}</span>
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </Container>
    </Section>
  );
}
