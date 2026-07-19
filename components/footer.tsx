import { siteConfig } from "@/site.config";
import { createWhatsAppUrl } from "@/lib/links";
import { Brand } from "@/components/brand";
import { Arrow } from "@/components/arrow";

export function Footer() {
  const whatsappUrl = createWhatsAppUrl(siteConfig.contact.whatsapp, siteConfig.contact.whatsappMessage);

  return (
    <footer className="footer">
      <div className="footer-top">
        <Brand />
        <div><p>{siteConfig.tagline}</p><span>{siteConfig.sections.footer.subtitle}</span></div>
        <a className="button button--gold" href={whatsappUrl} target="_blank" rel="noreferrer">Conversemos <Arrow /></a>
      </div>
      <div className="footer-links">
        <div><strong>Explorar</strong>{siteConfig.navigation.map((item) => <a key={item.href} href={item.href}>{item.label}</a>)}</div>
        <div><strong>Recursos</strong><a href="/informe-legalia.pdf" target="_blank">Informe académico</a><a href="#preguntas">Preguntas frecuentes</a><a href="#testimonios">Experiencias</a></div>
        <div><strong>Contacto</strong><a href={`mailto:${siteConfig.contact.email}`}>{siteConfig.contact.email}</a><span>{siteConfig.contact.address}</span><span>{siteConfig.contact.schedule}</span></div>
        <div><strong>Redes</strong><a href={siteConfig.social.linkedin} target="_blank" rel="noreferrer">LinkedIn</a><a href={siteConfig.social.instagram} target="_blank" rel="noreferrer">Instagram</a><a href={siteConfig.social.youtube} target="_blank" rel="noreferrer">YouTube</a></div>
      </div>
      <div className="footer-bottom"><span>© {new Date().getFullYear()} {siteConfig.legalName}</span><span>{siteConfig.legal.disclaimer}</span></div>
    </footer>
  );
}
