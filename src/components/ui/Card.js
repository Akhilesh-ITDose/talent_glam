import { cn } from "@/lib/utils/cn";

export function Card({ className, children, ...props }) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-brand/10 bg-card p-6 shadow-sm transition-shadow duration-200 hover:shadow-md dark:border-white/10",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}
