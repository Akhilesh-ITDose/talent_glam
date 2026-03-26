import { cn } from "@/lib/utils/cn";

export function Section({
  id,
  className,
  children,
  as: Component = "section",
  "aria-labelledby": ariaLabelledBy,
  ...props
}) {
  return (
    <Component
      id={id}
      aria-labelledby={ariaLabelledBy}
      className={cn("scroll-mt-24 py-16 md:py-24", className)}
      {...props}
    >
      {children}
    </Component>
  );
}
