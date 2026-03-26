"use client";

import { motion } from "framer-motion";
import { introContent } from "@/features/landing/data/landing-content";
import { fadeUp } from "@/config/animation";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";

export function IntroSection() {
  return (
    <Section
      id={introContent.id}
      className="bg-background pb-4 pt-4 md:pb-8 md:pt-8"
      aria-label="Introduction"
    >
      <Container>
        <motion.p
          className="mx-auto max-w-3xl text-pretty text-center text-lg leading-relaxed text-muted md:text-xl"
          {...fadeUp}
        >
          {introContent.text}
        </motion.p>
      </Container>
    </Section>
  );
}
