"use client";

import { motion } from "framer-motion";
import { highlightsContent } from "@/features/landing/data/landing-content";
import { motionViewport } from "@/config/animation";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { FeatureIcon } from "@/components/ui/FeatureIcon";

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.1 },
  },
};

const item = {
  hidden: { opacity: 0, y: 18 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] },
  },
};

export function FeaturesSection() {
  const headingId = `${highlightsContent.id}-heading`;

  return (
    <Section
      id={highlightsContent.id}
      aria-labelledby={headingId}
      className="bg-background"
    >
      <Container>
        <SectionHeading
          id={headingId}
          title={highlightsContent.title}
          subtitle={highlightsContent.subtitle}
        />
        <motion.ul
          className="grid gap-6 md:grid-cols-3 lg:gap-8"
          initial="hidden"
          whileInView="show"
          viewport={motionViewport}
          variants={container}
        >
          {highlightsContent.items.map((feature) => (
            <motion.li key={feature.title} variants={item}>
              <Card className="h-full">
                <FeatureIcon name={feature.icon} />
                <h3 className="mt-5 text-xl font-semibold text-foreground">
                  {feature.title}
                </h3>
                <p className="mt-2 text-muted">{feature.description}</p>
              </Card>
            </motion.li>
          ))}
        </motion.ul>
      </Container>
    </Section>
  );
}
