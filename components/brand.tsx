import clsx from "clsx";

/**
 * "80/20 VISION / Optical / Horizontal / Dark": flat silver optical eye + Michroma wordmark.
 * Desktop is 220 × 39.27. `scale` shrinks the whole lockup (mobile header uses 180 / 220).
 */
export function Logo({
  scale = 1,
  className,
}: {
  scale?: number;
  className?: string;
}) {
  const px = (n: number) => `${n * scale}px`;

  return (
    <span
      className={clsx("relative block shrink-0", className)}
      style={{ width: px(220), height: px(39.268) }}
    >
      <span
        aria-hidden
        className="absolute left-0 top-0 overflow-hidden"
        style={{ width: px(59.381), height: px(39.268) }}
      >
        <span
          className="absolute left-0"
          style={{ top: px(-10.06), width: px(59.381), height: px(59.381) }}
        >
          <img
            alt=""
            className="absolute inset-0 block size-full"
            src="/brand/eye-frame-nav.svg"
          />
          <img
            alt=""
            className="absolute block"
            src="/brand/eye-iris-nav.svg"
            style={{
              left: px(14.25),
              top: px(14.25),
              width: px(30.878),
              height: px(30.878),
            }}
          />
        </span>
      </span>
      <span
        className="absolute whitespace-nowrap font-wordmark text-[#f1eff2]"
        style={{
          left: px(67.17),
          top: px(9.9),
          fontSize: px(16.062),
          lineHeight: px(19.469),
          letterSpacing: px(0.1606),
        }}
      >
        80/20 VISION
      </span>
    </span>
  );
}

/** Stacked gradient lockup used in the mobile menu: 126px eye over the 218px gradient wordmark. */
export function StackedGradientLogo({ className }: { className?: string }) {
  return (
    <span className={clsx("flex flex-col items-center", className)}>
      <img
        alt=""
        className="block size-[126px]"
        height={126}
        src="/brand/eye-gradient.svg"
        width={126}
      />
      <img
        alt="80/20 VISION"
        className="mt-[-3px] block h-[18.047px] w-[218.069px]"
        height={18}
        src="/brand/wordmark-gradient.svg"
        width={218}
      />
    </span>
  );
}

/** Small arrow used by CTAs and tertiary links. */
export function Arrow({ className }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={clsx(
        "inline-block transition-transform duration-200 group-hover:-translate-y-px group-hover:translate-x-px",
        className,
      )}
    >
      ↗
    </span>
  );
}
