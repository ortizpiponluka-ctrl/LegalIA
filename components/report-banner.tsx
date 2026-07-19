import Image from "next/image";
import { siteConfig } from "@/site.config";
import { Arrow } from "@/components/arrow";

export function ReportBanner() {
  const copy = siteConfig.sections.report;
  return (
    <section className="report-banner section-shell" id="informe" aria-label="Informe académico">
      <div className="report-cover">
        <Image src={siteConfig.logo} width={140} height={140} alt="" />
        <div><span>INFORME ESCRITO</span><strong>Derecho<br />Societario</strong><small>Universidad de Aconcagua · 2026</small></div>
      </div>
      <div className="report-copy">
        <p className="kicker">{copy.eyebrow}</p>
        <h2>{copy.title}</h2>
        <p>{copy.description}</p>
        <dl><div><dt>Tipo societario</dt><dd>{siteConfig.legal.companyType}</dd></div><div><dt>Regulación</dt><dd>{siteConfig.legal.regulation}</dd></div><div><dt>Capital propuesto</dt><dd>{siteConfig.legal.capital}</dd></div><div><dt>Duración</dt><dd>{siteConfig.legal.duration}</dd></div></dl>
        <a className="button button--dark" href="/informe-legalia.pdf" target="_blank" rel="noreferrer">{copy.button} <Arrow /></a>
      </div>
    </section>
  );
}
