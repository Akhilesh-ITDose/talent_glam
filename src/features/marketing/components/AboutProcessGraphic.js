"use client";

import { motion } from "framer-motion";
import { motionViewport } from "@/config/animation";

const ease = [0.22, 1, 0.36, 1];

/** Visual accent per column — stays on-brand */
const TRACK_THEMES = [
  {
    label: "clients",
    spine: "from-brand via-brand/80 to-accent/90",
    glow: "from-brand/20 to-transparent",
    dot: "from-brand to-brand-dark",
    ring: "ring-brand/25",
    chip: "bg-brand/12 text-brand dark:bg-brand/25 dark:text-surface-mint",
  },
  {
    label: "candidates",
    spine: "from-accent via-brand to-brand-dark",
    glow: "from-accent/25 to-transparent",
    dot: "from-accent to-accent-hover",
    ring: "ring-accent/30",
    chip: "bg-accent/15 text-brand-dark dark:bg-accent/20 dark:text-surface-mint",
  },
  {
    label: "coaching",
    spine: "from-brand-dark via-brand to-surface-mint",
    glow: "from-surface-mint/40 to-transparent",
    dot: "from-brand-dark to-brand",
    ring: "ring-brand-dark/20",
    chip: "bg-surface-mint/80 text-brand-dark dark:bg-brand/30 dark:text-surface-mint",
  },
];

const listVariants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.07, delayChildren: 0.08 },
  },
};

const rowVariants = {
  hidden: { opacity: 0, x: -12 },
  show: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.45, ease },
  },
};

function ProcessTimeline({ steps, theme }) {
  return (
    <div className="relative mt-10">
      <motion.div
        className={`pointer-events-none absolute left-4 top-2 bottom-2 w-0.5 rounded-full bg-gradient-to-b ${theme.spine} opacity-90 dark:opacity-100`}
        initial={{ scaleY: 0, opacity: 0 }}
        whileInView={{ scaleY: 1, opacity: 1 }}
        viewport={{ once: true, margin: "-24px" }}
        style={{ transformOrigin: "top center" }}
        transition={{ duration: 0.85, ease }}
        aria-hidden
      />

      <motion.ol
        className="relative space-y-3"
        variants={listVariants}
        initial="hidden"
        whileInView="show"
        viewport={motionViewport}
      >
        {steps.map((step, i) => (
          <motion.li
            key={`${step}-${i}`}
            variants={rowVariants}
            className="relative flex gap-4 pl-1 sm:gap-5"
          >
            <div className="relative z-[1] flex w-8 shrink-0 justify-center pt-[14px] sm:w-9">
              <motion.span
                className={`h-3.5 w-3.5 rounded-full bg-gradient-to-br ${theme.dot} shadow-md ring-4 ring-card ${theme.ring} dark:ring-card`}
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{
                  type: "spring",
                  stiffness: 400,
                  damping: 22,
                  delay: 0.05 * i,
                }}
                aria-hidden
              />
            </div>

            <motion.div
              className="group/step min-w-0 flex-1"
              whileHover={{ y: -3 }}
              transition={{ type: "spring", stiffness: 420, damping: 26 }}
            >
              <div
                className={`relative overflow-hidden rounded-2xl border border-brand/10 bg-card/90 px-4 py-3.5 shadow-sm backdrop-blur-sm transition-[box-shadow,border-color] duration-300 group-hover/step:border-brand/20 group-hover/step:shadow-md dark:border-white/10 dark:bg-card/80 dark:group-hover/step:border-white/18`}
              >
                <div
                  className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${theme.glow} opacity-0 transition-opacity duration-500 group-hover/step:opacity-100`}
                  aria-hidden
                />
                <div
                  className="absolute left-0 top-3 bottom-3 w-1 rounded-full bg-gradient-to-b from-brand to-accent opacity-80 dark:opacity-90"
                  aria-hidden
                />
                <p className="relative pl-3 text-[15px] font-semibold leading-snug tracking-tight text-foreground sm:text-base">
                  {step}
                </p>
              </div>
            </motion.div>
          </motion.li>
        ))}
      </motion.ol>
    </div>
  );
}

function processTrackVariants(index) {
  return {
    hidden: { opacity: 0, y: 40 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease, delay: index * 0.12 },
    },
  };
}

function ProcessTrack({ label, steps, trackIndex }) {
  const theme = TRACK_THEMES[trackIndex % TRACK_THEMES.length];

  return (
    <motion.article
      variants={processTrackVariants(trackIndex)}
      initial="hidden"
      whileInView="show"
      viewport={motionViewport}
      aria-labelledby={`process-track-title-${trackIndex}`}
      className="group/track relative flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-brand/10 bg-card shadow-[0_1px_0_rgba(31,95,99,0.06),0_18px_48px_-24px_rgba(23,72,75,0.18)] ring-1 ring-black/[0.02] dark:border-white/10 dark:bg-card dark:shadow-[0_1px_0_rgba(255,255,255,0.04),0_24px_56px_-28px_rgba(0,0,0,0.55)] dark:ring-white/[0.04]"
    >
      <div
        className={`pointer-events-none absolute -right-32 -top-32 h-64 w-64 rounded-full bg-gradient-to-br ${theme.glow} opacity-70 blur-3xl transition-opacity duration-700 group-hover/track:opacity-100 dark:opacity-40`}
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand/20 to-transparent dark:via-white/15"
        aria-hidden
      />

      <motion.div
        className={`h-1 w-full origin-left bg-gradient-to-r ${theme.spine}`}
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, margin: "-20px" }}
        transition={{ duration: 0.75, ease, delay: 0.08 + trackIndex * 0.05 }}
        aria-hidden
      />

      <div className="relative flex flex-1 flex-col p-6 sm:p-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
          <div>
            <p
              className={`mb-2 inline-flex rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] ${theme.chip}`}
            >
              Flow
            </p>
            <h3
              id={`process-track-title-${trackIndex}`}
              className="font-sans text-2xl font-bold tracking-tight text-foreground sm:text-[1.65rem] sm:leading-tight"
            >
              {label}
            </h3>
          </div>
        </div>

        <ProcessTimeline steps={steps} theme={theme} />
      </div>
    </motion.article>
  );
}

export function AboutProcessGraphic({ process }) {
  return (
    <div className="grid gap-8 md:grid-cols-2 md:gap-7 lg:grid-cols-3 lg:gap-6 xl:gap-8">
      {process.map((row, i) => (
        <ProcessTrack
          key={row.label}
          label={row.label}
          steps={row.steps}
          trackIndex={i}
        />
      ))}
    </div>
  );
}
