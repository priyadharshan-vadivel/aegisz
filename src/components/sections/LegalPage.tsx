import { Section, SectionHeading } from "@/components/ui/Section";
import { site } from "@/content/site";
import { POLICY_EFFECTIVE } from "@/content/legal";
import { JsonLd, breadcrumbLd } from "@/lib/ld";

export type LegalSection = { id: string; title: string; body: React.ReactNode };

export const mailLink = (
  <a href={`mailto:${site.email}`} className="text-fg underline underline-offset-4">
    {site.email}
  </a>
);

export const bullets = (items: React.ReactNode[]) => (
  <ul className="space-y-2.5 border-l border-border-strong pl-5">
    {items.map((item, i) => (
      <li key={i}>{item}</li>
    ))}
  </ul>
);

/** One h1, ruled sections with h2s, and the effective date. Used by every policy page. */
export function LegalPage({
  slug,
  title,
  intro,
  sections,
}: {
  slug: string;
  title: string;
  intro: React.ReactNode;
  sections: LegalSection[];
}) {
  return (
    <Section labelledBy={`${slug}-title`} className="pt-14 sm:pt-20">
      <JsonLd data={breadcrumbLd([{ name: "Home", path: "/" }, { name: title, path: `/${slug}` }])} />
      <SectionHeading id={`${slug}-title`} as="h1" eyebrow="Legal" title={title} body={intro} />
      <p className="mt-6 text-sm text-fg-subtle">Effective {POLICY_EFFECTIVE}</p>
      <div className="mt-14 max-w-measure space-y-12">
        {sections.map((s) => (
          <section key={s.id} aria-labelledby={`${slug}-${s.id}`}>
            <h2 id={`${slug}-${s.id}`} className="text-h3 text-fg">
              {s.title}
            </h2>
            <div className="mt-3 space-y-3 text-fg-muted">{s.body}</div>
          </section>
        ))}
        <p className="text-sm text-fg-subtle">Effective and last updated {POLICY_EFFECTIVE}.</p>
      </div>
    </Section>
  );
}
