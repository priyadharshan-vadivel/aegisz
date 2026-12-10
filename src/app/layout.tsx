import type { Metadata, Viewport } from "next";
import "./globals.css";
import { fontMono, fontSans } from "@/styles/fonts";
import { companyLinkedIn, site } from "@/content/site";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | Cybersecurity Products & Solutions in India`,
    template: `%s · ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  openGraph: {
    siteName: site.name,
    locale: "en_IN",
    type: "website",
    url: "/",
  },
  twitter: { card: "summary_large_image" },
  // Icons come from src/app/favicon.ico, icon.png and apple-icon.png (scripts/make-icons.mjs).
};

/** Organization structured data: lets Google show the AegisZ logo and name in results. */
const organizationLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.name,
  url: site.url,
  logo: `${site.url}/icon.png`,
  email: site.email,
  telephone: "+91-79049-47207",
  address: { "@type": "PostalAddress", addressRegion: "Tamil Nadu", addressCountry: "IN" },
  // Empty until the company LinkedIn page exists (see companyLinkedIn in content/site.ts).
  sameAs: companyLinkedIn ? [companyLinkedIn] : [],
};

const websiteLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: site.name,
  url: site.url,
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  // Browser UI colour can't read CSS variables; keep in sync with --ae-black in theme.css.
  // One value, not a pair: the site has no light theme.
  themeColor: "#05070A",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // suppressHydrationWarning covers this element's own attributes only, one level
    // deep, so it cannot mask a real mismatch further down. It is here because
    // extensions (password managers, dark-mode and accessibility add-ons) routinely
    // write classes and data-* onto <html> before React hydrates.
    <html lang="en-IN" data-theme="dark" suppressHydrationWarning className={`${fontSans.variable} ${fontMono.variable}`}>
      <body className="flex min-h-dvh flex-col">
        <script
          type="application/ld+json"
          // Static object built from site constants, never user input. Escape "<" so it can't close the tag.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationLd).replace(/</g, "\\u003c") }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteLd).replace(/</g, "\\u003c") }}
        />
        <MotionProvider>
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-accent focus:px-4 focus:py-2 focus:text-accent-fg"
          >
            Skip to content
          </a>
          <Header />
          <main id="main" tabIndex={-1} className="flex-1 outline-none">
            {children}
          </main>
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}
