import Link from "next/link";

/**
 * Official Navigator Sea Land logo, converted from the supplied brand artwork.
 *
 * `dark` (default) is the full-colour logo for light backgrounds. `light` is the
 * reversed version for the dark footer and admin sidebar: same artwork, with the
 * navy lettering and tagline in white so they stay legible.
 *
 * Size it by height through `className`; the width follows the artwork's ratio.
 */
export function Logo({
  variant = "dark",
  className = "h-12",
}: {
  variant?: "dark" | "light";
  className?: string;
}) {
  return (
    <Link href="/" className="inline-flex shrink-0 items-center" aria-label="Navigator Sea Land — home">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={variant === "light" ? "/logo-reversed.svg" : "/logo.svg"}
        alt=""
        width={1683}
        height={743}
        className={`w-auto ${className}`}
      />
    </Link>
  );
}
