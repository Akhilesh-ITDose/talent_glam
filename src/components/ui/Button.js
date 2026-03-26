import Link from "next/link";
import { cn } from "@/lib/utils/cn";

const variants = {
  primary:
    "bg-brand text-white shadow-sm hover:bg-brand-dark focus-visible:outline-brand",
  secondary:
    "bg-accent text-brand-dark shadow-sm hover:bg-accent-hover focus-visible:outline-accent",
  outline:
    "border-2 border-brand/25 bg-transparent text-brand hover:border-brand hover:bg-surface-mint dark:border-white/20 dark:text-foreground dark:hover:bg-white/5",
  ghost:
    "text-brand hover:bg-surface-mint dark:text-foreground dark:hover:bg-white/10",
};

const sizes = {
  sm: "min-h-10 px-4 text-sm",
  md: "min-h-11 px-6 text-base",
  lg: "min-h-12 px-8 text-base sm:text-lg",
};

const focusRing =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2";

export function Button({
  className,
  variant = "primary",
  size = "md",
  href,
  children,
  ...props
}) {
  const classes = cn(
    "inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-colors duration-200 disabled:pointer-events-none disabled:opacity-50",
    focusRing,
    variants[variant],
    sizes[size],
    className,
  );

  if (href) {
    return (
      <Link href={href} className={classes} {...props}>
        {children}
      </Link>
    );
  }

  return (
    <button type="button" className={classes} {...props}>
      {children}
    </button>
  );
}
