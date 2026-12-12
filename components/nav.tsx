"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import clsx from "clsx";

import { Logo, StackedGradientLogo } from "@/components/brand";
import { Button } from "@/components/button";
import { siteConfig } from "@/lib/site";

function isActive(pathname: string, href: string) {
  return href === "/"
    ? pathname === "/"
    : pathname === href || pathname.startsWith(`${href}/`);
}

/**
 * "Navigation" (desktop, 82px) and "Mobile navigation" (70px) with the full-screen
 * glass menu overlay (Figma 2417:14798).
 */
export function Nav() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const menuButton = useRef<HTMLButtonElement>(null);
  const overlay = useRef<HTMLDivElement>(null);
  const wasOpen = useRef(false);

  const close = useCallback(() => setOpen(false), []);

  // Close on navigation.
  useEffect(() => setOpen(false), [pathname]);

  // Close if the viewport grows past the mobile layout.
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const onChange = () => mq.matches && setOpen(false);

    mq.addEventListener("change", onChange);

    return () => mq.removeEventListener("change", onChange);
  }, []);

  // Scroll lock, Escape, focus trap and focus restore.
  useEffect(() => {
    if (!open) {
      if (wasOpen.current) menuButton.current?.focus();
      wasOpen.current = false;

      return;
    }
    wasOpen.current = true;

    const { overflow } = document.body.style;

    document.body.style.overflow = "hidden";

    const focusables = () =>
      Array.from(
        overlay.current?.querySelectorAll<HTMLElement>(
          "a[href], button:not([disabled])",
        ) ?? [],
      );

    requestAnimationFrame(() => focusables()[0]?.focus());

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        setOpen(false);

        return;
      }
      if (e.key !== "Tab") return;
      const items = focusables();

      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];

      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = overflow;
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  // The logo at the top of the menu links home, so there is no separate Home item.
  const mobileLinks = siteConfig.nav;

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-line bg-obsidian/95 backdrop-blur-md supports-[backdrop-filter]:bg-obsidian/85">
        <a
          className="t-ui sr-only rounded-full bg-cta px-4 py-2 text-cta-ink focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50"
          href="#main"
        >
          Skip to content
        </a>
        <nav
          aria-label="Main"
          className="relative mx-auto flex h-[69px] max-w-page items-center justify-between px-5 md:px-10 lg:h-[81px] lg:px-16"
        >
          <Link
            aria-label="80/20 VISION home"
            className="focus-ring rounded-sm"
            href="/"
          >
            <Logo className="hidden lg:block" />
            <Logo className="lg:hidden" scale={180 / 220} />
          </Link>

          <ul className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-[42px] lg:flex">
            {siteConfig.nav.map((item) => (
              <li key={item.href}>
                <Link
                  aria-current={
                    isActive(pathname, item.href) ? "page" : undefined
                  }
                  className="t-ui focus-ring rounded-sm text-muted transition-colors duration-200 hover:text-fg aria-[current=page]:text-fg"
                  href={item.href}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          <Button
            arrow
            className="hidden w-[164px] lg:inline-flex"
            href="/contact"
          >
            Start a project
          </Button>

          <button
            ref={menuButton}
            aria-controls="mobile-menu"
            aria-expanded={open}
            className="focus-ring -mr-2 flex h-11 items-center gap-[6px] rounded-full px-2 text-[14px] font-medium leading-[18px] text-fg lg:hidden"
            type="button"
            onClick={() => setOpen(true)}
          >
            Menu{" "}
            <span aria-hidden className="text-[16px]">
              +
            </span>
          </button>
        </nav>
      </header>

      {/* Outside the header: its backdrop-filter would otherwise contain this fixed overlay. */}
      <div
        ref={overlay}
        aria-label="Menu"
        aria-modal="true"
        className={clsx(
          "fixed inset-0 z-50 flex h-[100dvh] flex-col items-center bg-[rgba(10,11,16,0.83)] backdrop-blur-[30px] duration-300 ease-out motion-reduce:transition-none lg:hidden",
          // Visibility flips instantly on open (so focus can move in) and after the fade on close.
          open
            ? "visible opacity-100 transition-opacity"
            : "invisible opacity-0 transition-[opacity,visibility]",
        )}
        id="mobile-menu"
        role="dialog"
      >
        <div className="flex h-[70px] w-full shrink-0 items-center justify-end px-5 md:px-10">
          <button
            className="focus-ring -mr-2 flex h-11 items-center gap-[6px] rounded-full px-2 text-[14px] font-medium leading-[18px] text-fg"
            type="button"
            onClick={close}
          >
            Close{" "}
            <span aria-hidden className="text-[18px] leading-none">
              ×
            </span>
          </button>
        </div>

        <div
          className={clsx(
            "flex min-h-0 w-full flex-1 flex-col items-center overflow-y-auto pb-[calc(64px+env(safe-area-inset-bottom))] transition-transform duration-300 ease-out motion-reduce:transition-none",
            open ? "translate-y-0" : "translate-y-3",
          )}
        >
          <Link
            aria-label="80/20 VISION home"
            className="focus-ring mt-6 rounded-sm"
            href="/"
          >
            <StackedGradientLogo />
          </Link>

          <ul className="my-auto flex flex-col items-center gap-[5px] py-8">
            {mobileLinks.map((item) => (
              <li key={item.href}>
                <Link
                  aria-current={
                    isActive(pathname, item.href) ? "page" : undefined
                  }
                  className="focus-ring flex h-[50px] items-center rounded-sm px-4 text-[24px] font-medium leading-[30px] text-[#b8b8c1] transition-colors hover:text-fg aria-[current=page]:text-fg"
                  href={item.href}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          <Button
            arrow
            className="w-[178px] shrink-0"
            href="/contact"
            size="lg"
          >
            Start a project
          </Button>
        </div>
      </div>
    </>
  );
}
