import Image from "next/image";
import { siteConfig } from "@/site.config";
import { SectionHeading } from "@/components/section-heading";

export function About() {
  return (
    <section className="about" id="empresa">
      <div className="section-shell">
        <SectionHeading
          light
          index="03 / EMPRESA"
          eyebrow={siteConfig.about.eyebrow}
          title={siteConfig.about.title}
          description={siteConfig.about.description}
        />
        <div className="mission-grid">
          <article><span>M / 01</span><h3>Misión</h3><p>{siteConfig.about.mission}</p></article>
          <article><span>V / 02</span><h3>Visión</h3><p>{siteConfig.about.vision}</p></article>
          <div className="about-mark">
            <Image src={siteConfig.logo} width={250} height={250} alt={`Logo de ${siteConfig.legalName}`} />
            <span>{siteConfig.tagline}</span>
          </div>
        </div>
        <div className="values">
          <p>Valores que guían cada decisión</p>
          <div>{siteConfig.about.values.map((value, index) => <span key={value}><b>{String(index + 1).padStart(2, "0")}</b>{value}</span>)}</div>
        </div>
      </div>
    </section>
  );
}
