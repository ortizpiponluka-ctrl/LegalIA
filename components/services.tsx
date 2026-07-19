"use client";

import { useState } from "react";
import { siteConfig } from "@/site.config";
import { Arrow } from "@/components/arrow";
import { SectionHeading } from "@/components/section-heading";

export function Services() {
  const [category, setCategory] = useState<string>(siteConfig.categories[0]);
  const visibleServices = siteConfig.services.filter((service) => service.category === category);
  const copy = siteConfig.sections.services;

  return (
    <section className="services section-shell" id="servicios">
      <SectionHeading
        index={copy.index}
        eyebrow={copy.eyebrow}
        title={copy.title}
        description={copy.description}
      />
      <div className="category-tabs" role="tablist" aria-label="Categorías de servicios">
        {siteConfig.categories.map((item) => (
          <button key={item} type="button" role="tab" aria-selected={category === item} onClick={() => setCategory(item)}>{item}</button>
        ))}
      </div>
      <div className="service-grid">
        {visibleServices.map((service) => (
          <article key={service.id} className={"featured" in service && service.featured ? "service-card service-card--featured" : "service-card"}>
            <div className="service-card__top"><span>{service.number}</span><i aria-hidden="true">{service.icon}</i></div>
            <p className="card-label">{service.category}</p>
            <h3>{service.name}</h3>
            <strong>{service.shortDescription}</strong>
            <p>{service.description}</p>
            <ul>{service.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
            <a href="#proceso">Ver cómo funciona <Arrow /></a>
          </article>
        ))}
      </div>
    </section>
  );
}
