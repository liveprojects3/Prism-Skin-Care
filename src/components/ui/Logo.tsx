import Image from "next/image";
import { cn } from "@/lib/utils";

interface LogoProps {
  /** Control the size with a height class, e.g. `h-14`; width follows (about 4.5:1). */
  className?: string;
  /** Load eagerly. Use for the header logo, which is always above the fold. */
  eager?: boolean;
  /** `light` is the same logo with the dark lettering flipped to light, for dark backgrounds. */
  variant?: "dark" | "light";
}

/**
 * The Prism Skin Care logo: a teal and navy triangle mark with the PRISM SKIN CARE wordmark.
 * Source file: public/images/brand/prism-skin-care-logo.webp (transparent WebP, 900 x 199, trimmed).
 * The default lettering is dark, so use it on light surfaces. On dark surfaces
 * use `variant="light"` (public/images/brand/prism-skin-care-logo-light.webp).
 */
export function Logo({ className, eager, variant = "dark" }: LogoProps) {
  return (
    <Image
      src={variant === "light" ? "/images/brand/prism-skin-care-logo-light.webp" : "/images/brand/prism-skin-care-logo.webp"}
      alt="Prism Skin Care"
      width={900}
      height={199}
      sizes="280px"
      loading={eager ? "eager" : undefined}
      className={cn("h-14 w-auto select-none", className)}
    />
  );
}
