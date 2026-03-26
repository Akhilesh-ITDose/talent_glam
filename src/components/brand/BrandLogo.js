import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { brandAssets } from "@/config/brand";
import { cn } from "@/lib/utils/cn";

const heightClass = {
  header: "h-8 w-auto sm:h-9",
  footer: "h-10 w-auto sm:h-11",
  inline: "h-7 w-auto sm:h-8",
};

/**
 * Official TalentGlam wordmark + icon (PNG).
 * Footer variant uses a light panel so teal art stays legible on dark backgrounds.
 */
export function BrandLogo({
  href = "/",
  variant = "header",
  className,
  priority = false,
}) {
  const img = (
    <Image
      src={brandAssets.logo}
      alt={`${siteConfig.name} — ${siteConfig.tagline}`}
      width={brandAssets.logoWidth}
      height={brandAssets.logoHeight}
      className={cn("object-contain object-left", heightClass[variant])}
      sizes="(max-width: 768px) 160px, 200px"
      priority={priority}
    />
  );

  if (variant === "footer") {
    return (
      <Link
        href={href}
        className={cn(
          "inline-flex rounded-xl bg-white p-2.5 shadow-sm ring-1 ring-black/8 transition-opacity hover:opacity-95 dark:ring-white/20",
          className,
        )}
      >
        {img}
      </Link>
    );
  }

  return (
    <Link
      href={href}
      className={cn(
        "inline-flex shrink-0 items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2",
        className,
      )}
    >
      {img}
    </Link>
  );
}
