import Link from "next/link";

import { Logo } from "@/components/brand";
import { Newsletter } from "@/components/newsletter";
import { siteConfig } from "@/lib/site";

const columns = [
  {
    title: "Studio",
    links: [
      { label: "Work", href: "/work" },
      { label: "Services", href: "/services" },
      { label: "About", href: "/about" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Nights",
    links: [
      { label: "Events", href: "/events" },
      { label: "Sound", href: "/sound" },
    ],
  },
];

/** Studio footer: newsletter, Studio and Nights columns, legal line and tagline. */
export function Footer() {
  return (
    <footer className="bg-obsidian text-fg">
      <div className="section-x mx-auto max-w-page">
        <div className="flex flex-col gap-12 border-t border-line pb-10 pt-12 md:gap-16 md:pb-12 md:pt-16">
          <div className="flex flex-col gap-12 lg:flex-row lg:items-start lg:justify-between">
            <div className="flex scroll-mt-24 flex-col gap-5" id="newsletter">
              <Link
                aria-label="80/20 VISION home"
                className="focus-ring self-start rounded-sm"
                href="/"
              >
                <Logo />
              </Link>
              <p className="text-[16px] leading-[24px] text-muted md:text-[17px]">
                Get the next one first. Events, releases and the occasional
                note.
              </p>
              <Newsletter />
            </div>
            <nav aria-label="Footer" className="flex gap-16 md:gap-24">
              {columns.map((col) => (
                <div key={col.title} className="flex flex-col gap-3">
                  <p className="t-label text-lavender">{col.title}</p>
                  <ul className="flex flex-col gap-[10px]">
                    {col.links.map((l) => (
                      <li key={l.label}>
                        <Link
                          className="t-ui focus-ring rounded-sm text-muted transition-colors hover:text-fg"
                          href={l.href}
                        >
                          {l.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </nav>
          </div>
          <div className="flex flex-col-reverse gap-4 md:flex-row md:items-center md:justify-between">
            <p className="text-[13px] leading-[16px] text-dim">
              © 2026 80/20 VISION LLC
            </p>
            <p className="t-tagline text-silver">{siteConfig.tagline}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
