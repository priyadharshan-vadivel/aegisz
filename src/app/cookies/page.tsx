import { LegalPage, bullets, mailLink, type LegalSection } from "@/components/sections/LegalPage";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Cookie Notice",
  description: "The cookies the AegisZ website sets: none of its own, no trackers, and only Vimeo's strictly necessary security cookies.",
  path: "/cookies",
});

// DRAFT, needs legal review before launch. Matches a real-browser audit on 10 December 2026 (production
// build, headed Chrome, every page scrolled so Vimeo and Turnstile loaded): document.cookie, localStorage
// and sessionStorage empty on every page; the only cookies in the browser were Cloudflare security
// cookies set by Vimeo's player. Re-run qa/cookies.mjs and update this page whenever an embed changes.
const cookieRows: [string, string, string][] = [
  ["__cf_bm", "player.vimeo.com / .vimeo.com", "Cloudflare bot protection for Vimeo's player. Expires after 30 minutes."],
  ["cf_clearance", ".vimeo.com", "Records that your browser passed Cloudflare's security check, so it is not asked again. Up to 1 year."],
  ["__cf_ob", "player.vimeo.com", "Set by Cloudflare for Vimeo's player. Deleted when you close the browser."],
];

const sections: LegalSection[] = [
  {
    id: "summary",
    title: "In short",
    body: (
      <>
        <p>
          The AegisZ website sets no cookies of its own and stores nothing in your browser. It runs no analytics or
          advertising trackers. The only cookies that appear are security cookies set by Vimeo&apos;s video player.
        </p>
        <p>
          Those cookies are strictly necessary: they protect the video service from bots and abuse, and they do not
          track you or build a profile. That is why the site does not show a cookie consent banner.
        </p>
      </>
    ),
  },
  {
    id: "own",
    title: "What the site itself stores",
    body: (
      <p>
        Nothing: no cookies, local storage or session storage. The fonts are served from our own domain. The &ldquo;Close&rdquo;
        on the docked video lasts until you reload the page and is not saved.
      </p>
    ),
  },
  {
    id: "vimeo",
    title: "Cookies set by the homepage film",
    body: (
      <>
        <p>
          The film on the homepage plays in Vimeo&apos;s player. It loads, muted, when it scrolls into view (if your device
          asks for reduced motion, only when you press play). We load it with Vimeo&apos;s do-not-track setting, so Vimeo
          sets no analytics or tracking cookies. Vimeo&apos;s network provider, Cloudflare, sets these:
        </p>
        <dl className="divide-y divide-border border-y border-border">
          {cookieRows.map(([name, domain, purpose]) => (
            <div key={name} className="grid gap-1 py-3 sm:grid-cols-[9rem_12rem_1fr] sm:gap-6">
              <dt className="font-mono text-fg">{name}</dt>
              <dd className="text-fg-subtle">{domain}</dd>
              <dd>{purpose}</dd>
            </div>
          ))}
        </dl>
      </>
    ),
  },
  {
    id: "third",
    title: "Other third-party services",
    body: (
      <>
        {bullets([
          <>
            <strong>Cloudflare Turnstile</strong> loads on pages with a form (contact, Cyber Sandbox early access and the
            IAAC overview request) to check that a person is filling it in. It set no cookies in our test; it may use
            storage inside its own frame for that check, under Cloudflare&apos;s terms.
          </>,
          <>
            <strong>Cal ID</strong> is a separate site. If you follow a booking link you leave AegisZ, and Cal ID&apos;s
            cookie and privacy terms apply there.
          </>,
          <>
            <strong>LinkedIn and Instagram</strong> are only links in the footer. Nothing from them loads on this site until
            you follow one.
          </>,
        ])}
        <p>Our host, Vercel, keeps standard server logs; these are not cookies.</p>
      </>
    ),
  },
  {
    id: "control",
    title: "Your choices",
    body: (
      <p>
        You can block or delete cookies and site data in your browser settings. If you block Vimeo&apos;s cookies the film
        may not play; if you block what Turnstile needs, the forms may not confirm you are a person, and you can email{" "}
        {mailLink} instead.
      </p>
    ),
  },
  {
    id: "changes",
    title: "Changes",
    body: (
      <p>
        If we ever add analytics or anything else that is not strictly necessary, we will update this page first and ask
        for your consent before it loads.
      </p>
    ),
  },
];

export default function CookiesPage() {
  return (
    <LegalPage
      slug="cookies"
      title="Cookie Notice"
      intro={<p>What this website stores in your browser, and what third parties may.</p>}
      sections={sections}
    />
  );
}
