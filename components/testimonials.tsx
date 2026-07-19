"use client";

import { useState } from "react";
import { siteConfig } from "@/site.config";
import { SectionHeading } from "@/components/section-heading";

export function Testimonials() {
  const [active, setActive] = useState(0);
  const testimonial = siteConfig.testimonials[active];
  const copy = siteConfig.sections.testimonials;

  return (
    <section className="testimonials section-shell" id="testimonios">
      <SectionHeading
        index={copy.index}
        eyebrow={copy.eyebrow}
        title={copy.title}
        description={copy.description}
      />
      <div className="testimonial-stage">
        <div className="quote-mark" aria-hidden="true">“</div>
        <blockquote key={testimonial.name}>
          <p>{testimonial.quote}</p>
          <footer>
            <span>{testimonial.initials}</span>
            <div><strong>{testimonial.name}</strong><small>{testimonial.role} · {testimonial.company}</small></div>
          </footer>
        </blockquote>
        <div className="testimonial-controls">
          {siteConfig.testimonials.map((item, index) => (
            <button key={item.name} type="button" aria-label={`Ver testimonio de ${item.name}`} aria-current={active === index} onClick={() => setActive(index)}>{String(index + 1).padStart(2, "0")}</button>
          ))}
        </div>
      </div>
    </section>
  );
}
