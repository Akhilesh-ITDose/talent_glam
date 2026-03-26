"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { heroContent } from "@/features/landing/data/landing-content";
import { fadeUp } from "@/config/animation";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export function HeroSection() {
  const { eyebrow, title, subtitle, primaryCta, secondaryCta, image } =
    heroContent;

  return (
    <section
      className="relative overflow-hidden bg-surface-mint/60 pb-16 pt-10 md:pb-24 md:pt-16 dark:bg-brand-dark/40"
      aria-labelledby="hero-title"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-accent/15 via-transparent to-transparent dark:from-accent/10"
        aria-hidden
      />
      <Container className="relative grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
        <div>
          {eyebrow ? (
            <motion.p
              className="mb-4 text-sm font-semibold uppercase tracking-wider text-accent"
              {...fadeUp}
            >
              {eyebrow}
            </motion.p>
          ) : null}
          <motion.h1
            id="hero-title"
            className="text-balance font-sans text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            {title}
          </motion.h1>
          <motion.p
            className="mt-6 max-w-xl text-pretty text-lg text-muted"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          >
            {subtitle}
          </motion.p>
          <motion.div
            className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          >
            <Button href={primaryCta.href} size="lg">
              {primaryCta.label}
            </Button>
            <Button href={secondaryCta.href} variant="outline" size="lg">
              {secondaryCta.label}
            </Button>
          </motion.div>
        </div>

        <motion.div
          className="relative mx-auto w-full max-w-xl lg:max-w-none"
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.55, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-brand/10 bg-card shadow-lg ring-1 ring-black/5 dark:border-white/10 dark:ring-white/10">
            <Image
              src={image.src}
              alt={image.alt}
              width={image.width}
              height={image.height}
              className="h-full w-full object-cover"
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
