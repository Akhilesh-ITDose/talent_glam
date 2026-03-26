/** Shared Framer Motion presets for landing sections */
export const motionViewport = {
  once: true,
  margin: "-64px",
  amount: 0.2,
};

export const fadeUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
  viewport: motionViewport,
};
