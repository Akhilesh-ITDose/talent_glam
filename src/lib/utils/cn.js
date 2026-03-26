import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Merge Tailwind classes safely (last wins, no conflicting utilities).
 */
export function cn(...inputs) {
  return twMerge(clsx(inputs));
}
