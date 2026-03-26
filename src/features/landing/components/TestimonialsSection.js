"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { testimonialsContent } from "@/features/landing/data/landing-content";
import { motionViewport } from "@/config/animation";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12 },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
  },
};

export function TestimonialsSection() {
  const headingId = `${testimonialsContent.id}-heading`;

  return (
    <Section
      id={testimonialsContent.id}
      aria-labelledby={headingId}
      className="bg-surface dark:bg-brand-dark/25"
    >
      <Container>
        <SectionHeading
          id={headingId}
          title={testimonialsContent.title}
          subtitle={testimonialsContent.subtitle}
        />
        <motion.ul
          className="mx-auto grid max-w-4xl gap-6 md:grid-cols-2 lg:gap-8"
          initial="hidden"
          whileInView="show"
          viewport={motionViewport}
          variants={container}
        >
          {testimonialsContent.quotes.map((t, i) => (
            <motion.li key={`${t.initials}-${i}`} variants={item}>
              <Card className="flex h-full flex-col">
                <blockquote className="flex flex-1 flex-col">
                  <p className="text-lg leading-relaxed text-foreground">
                    “{t.quote}”
                  </p>
                  <footer className="mt-8 flex items-center gap-3 border-t border-border pt-6">
                    <div className="relative h-11 w-11 overflow-hidden rounded-full bg-surface-mint ring-2 ring-brand/10 dark:bg-brand/30">
                      <Image
                        src={`https://ui-avatars.com/api/?name=${encodeURIComponent(t.initials)}&background=E6F2F2&color=164A4A&bold=true`}
                        alt=""
                        width={44}
                        height={44}
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <cite className="not-italic text-sm font-semibold text-foreground">
                        {t.name}
                      </cite>
                      <p className="text-sm text-muted">{t.role}</p>
                    </div>
                  </footer>
                </blockquote>
              </Card>
            </motion.li>
          ))}
        </motion.ul>
      </Container>
    </Section>
  );
}
