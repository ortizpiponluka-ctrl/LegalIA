import { siteConfig } from "@/site.config";
import { createWhatsAppUrl } from "@/lib/links";
import { Arrow } from "@/components/arrow";
import { DashboardPreview } from "@/components/dashboard-preview";

export function Hero() {
  const whatsappUrl = createWhatsAppUrl(siteConfig.contact.whatsapp, siteConfig.contact.whatsappMessage);

  return (
    <section className="hero" id="inicio">
      <div className="hero-grid" />
      <div className="hero-copy">
        <p className="eyebrow"><span />{siteConfig.hero.eyebrow}</p>
        <h1>{siteConfig.hero.title}<br /><em>{siteConfig.hero.highlightedTitle}</em></h1>
        <p className="hero-lead">{siteConfig.hero.description}</p>
        <div className="hero-actions">
          <a className="button button--gold" href={whatsappUrl} target="_blank" rel="noreferrer">{siteConfig.hero.primaryCta}<Arrow /></a>
          <a className="text-link" href="#plataforma">{siteConfig.hero.secondaryCta}<span>↓</span></a>
        </div>
        <div className="trust-row">
          {siteConfig.hero.stats.map((stat) => <div key={stat.label}><strong>{stat.value}</strong><span>{stat.label}</span></div>)}
        </div>
      </div>
      <DashboardPreview />
    </section>
  );
}
