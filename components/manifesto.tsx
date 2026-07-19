import { siteConfig } from "@/site.config";

export function Manifesto() {
  const copy = siteConfig.sections.manifesto;
  return (
    <section className="manifesto" aria-label="Propuesta de valor">
      <p>{copy.lead} <span>{copy.emphasis}</span></p>
      <div>{copy.strapline}</div>
    </section>
  );
}
