import { GeistMono } from "geist/font/mono";
import { GeistSans } from "geist/font/sans";
import {
  Cormorant_Garamond,
  Instrument_Serif,
  Michroma,
  Syne,
  Unbounded,
} from "next/font/google";

export const geistSans = GeistSans;
export const geistMono = GeistMono;

/** MasterCal wordmark: lowercase Unbounded Medium. */
export const unbounded = Unbounded({
  subsets: ["latin"],
  weight: ["500", "700"],
  variable: "--font-unbounded",
  display: "swap",
});

export const michroma = Michroma({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-michroma",
  display: "swap",
});

export const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

/** Atonal case study only: the in-game serif from the harmony viewer. */
export const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500"],
  variable: "--font-cormorant",
  display: "swap",
});

/** Camelot Trainer and Music Notes Trainer: the apps' own display face for key codes and notes. */
export const syne = Syne({
  subsets: ["latin"],
  weight: ["700"],
  variable: "--font-syne",
  display: "swap",
});
