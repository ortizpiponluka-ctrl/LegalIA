import { siteConfig } from "@/site.config";
import { SectionHeading } from "@/components/section-heading";

export function Faq() {
  const copy = siteConfig.sections.faq;
  return (
    <section className="faq section-shell" id="preguntas">
      <SectionHeading
        index={copy.index}
        eyebrow={copy.eyebrow}
        title={copy.title}
        description={copy.description}
      />
      <div className="faq-list">
        {siteConfig.faq.map((item, index) => (
          <details key={item.question} open={index === 0}>
            <summary><span>{String(index + 1).padStart(2, "0")}</span><strong>{item.question}</strong><i aria-hidden="true">＋</i></summary>
            <p>{item.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
