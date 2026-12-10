import { JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";

/*
 * The profile's two typefaces, and the only two the site uses.
 * next/font/google self-hosts them at build time, so no request ever reaches
 * fonts.gstatic.com and the CSP needs no font-src allowlist.
 *
 * Both are variable fonts: one file each covers every weight we need
 * (Jakarta 400/600/700/800, Mono 400), which beats shipping four static cuts.
 * theme.css maps these variables to --font-sans / --font-mono.
 */
export const fontSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-jakarta",
});

export const fontMono = JetBrains_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-jetbrains-mono",
});
