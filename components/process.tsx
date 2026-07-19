import { siteConfig } from "@/site.config";
import { SectionHeading } from "@/components/section-heading";

export function Process() {
  const copy = siteConfig.sections.process;
  return (
    <section className="process section-shell" id="proceso">
      <SectionHeading
        index={copy.index}
        eyebrow={copy.eyebrow}
        title={copy.title}
        description={copy.description}
      />
      <div className="process-track">
        {siteConfig.process.map((step, index) => (
          <article key={step.number}>
            <span>{step.number}</span>
            <div className="process-dot"><i /></div>
            <h3>{step.title}</h3>
            <p>{step.description}</p>
            {index < siteConfig.process.length - 1 ? <b aria-hidden="true">→</b> : null}
          </article>
        ))}
      </div>
      <div className="process-note">
        <span>Tiempo estimado</span>
        <strong>{copy.timing}</strong>
        <p>{copy.timingNote}</p>
      </div>
    </section>
  );
}
