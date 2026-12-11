import "@/styles/globals.css";
import type { Metadata, Viewport } from "next";

import clsx from "clsx";

import {
  cormorant,
  geistMono,
  geistSans,
  instrumentSerif,
  michroma,
  syne,
  unbounded,
} from "./fonts";

import { Footer } from "@/components/footer";
import { Nav } from "@/components/nav";
import { pageMetadata } from "@/lib/metadata";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  ...pageMetadata({ path: "/", og: "home" }),
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.png", type: "image/png", sizes: "512x512" },
    ],
    apple: { url: "/apple-icon.png", sizes: "180x180" },
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0b0f",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      className={clsx(
        geistSans.variable,
        geistMono.variable,
        unbounded.variable,
        michroma.variable,
        instrumentSerif.variable,
        cormorant.variable,
        syne.variable,
      )}
      lang="en"
    >
      <body className="min-h-screen bg-obsidian font-sans text-fg">
        <Nav />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
