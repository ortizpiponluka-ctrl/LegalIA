import { siteConfig } from "@/site.config";
import { SectionHeading } from "@/components/section-heading";

export function Benefits() {
  const copy = siteConfig.sections.benefits;
  return (
    <section className="benefits section-shell" id="plataforma">
      <SectionHeading
        index={copy.index}
        eyebrow={copy.eyebrow}
        title={copy.title}
        description={copy.description}
      />
      <div className="before-after">
        <span><b>Antes</b>{copy.before}</span><i>→</i><span><b>Con LegalIA</b>{copy.after}</span>
      </div>
      <div className="feature-grid">
        {siteConfig.benefits.map((benefit) => (
          <article key={benefit.number}>
            <span>{benefit.number}</span>
            <div className="feature-icon" aria-hidden="true"><b>{benefit.icon}</b></div>
            <h3>{benefit.title}</h3>
            <p>{benefit.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
