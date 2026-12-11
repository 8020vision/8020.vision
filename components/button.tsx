import Link from "next/link";
import clsx from "clsx";

import { Arrow } from "@/components/brand";

/**
 * "Web / Button" from the rebrand: pill buttons.
 * - primary: orange fill (#E19C6D), dark text
 * - secondary: #12141A fill, #292C36 border, white text
 * - tertiary / link: text links in lavender or orange with ↗
 * Legacy variant names map onto the new set.
 */
type Variant =
  | "primary"
  | "secondary"
  | "tertiary"
  | "link"
  | "outline"
  | "ink"
  | "outline-ink";
type Size = "md" | "lg";

const pill =
  "group inline-flex select-none items-center justify-center gap-[6px] whitespace-nowrap rounded-full font-sans font-medium transition-[background-color,border-color,color,transform] duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-lavender active:translate-y-px disabled:pointer-events-none aria-disabled:pointer-events-none";

const sizes: Record<Size, string> = {
  md: "h-12 px-[22px] text-[15px] leading-[18px]",
  lg: "h-14 px-7 text-[16px] leading-[20px]",
};

const secondary =
  "border border-line bg-card text-fg hover:border-[#3a3e4a] hover:bg-[#191c24] active:bg-[#0f1116] disabled:opacity-50 aria-disabled:opacity-50";

const styles: Record<Variant, string> = {
  primary:
    "bg-cta text-cta-ink hover:bg-cta-hover active:bg-cta-active disabled:opacity-50 aria-disabled:opacity-50",
  secondary,
  outline: secondary,
  ink: secondary,
  "outline-ink": secondary,
  tertiary:
    "text-lavender hover:text-[#cbb2e6] focus-visible:outline-offset-4 rounded-sm",
  link: "text-cta hover:text-cta-hover focus-visible:outline-offset-4 rounded-sm",
};

function classes(variant: Variant, size: Size, className?: string) {
  const text = variant === "tertiary" || variant === "link";

  return clsx(
    pill,
    styles[variant],
    text ? "text-[15px] leading-[18px]" : sizes[size],
    className,
  );
}

export function Button({
  href,
  children,
  variant = "primary",
  size = "md",
  arrow,
  className,
  ...rest
}: {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  size?: Size;
  /** Append the ↗ arrow. */
  arrow?: boolean;
  className?: string;
} & Omit<
  React.AnchorHTMLAttributes<HTMLAnchorElement>,
  "href" | "className" | "children"
>) {
  const external = /^https?:/.test(href);

  return (
    <Link
      className={classes(variant, size, className)}
      href={href}
      {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
      {...rest}
    >
      {children}
      {arrow && <Arrow />}
    </Link>
  );
}

export function SubmitButton({
  children,
  variant = "primary",
  size = "md",
  className,
  disabled,
  loading,
  arrow,
}: {
  children: React.ReactNode;
  variant?: Variant;
  size?: Size;
  className?: string;
  disabled?: boolean;
  loading?: boolean;
  arrow?: boolean;
}) {
  return (
    <button
      aria-busy={loading || undefined}
      className={classes(variant, size, className)}
      disabled={disabled || loading}
      type="submit"
    >
      {loading && (
        <span
          aria-hidden
          className="size-4 animate-spin rounded-full border-2 border-current border-r-transparent motion-reduce:animate-none"
        />
      )}
      {children}
      {arrow && !loading && <Arrow />}
    </button>
  );
}
