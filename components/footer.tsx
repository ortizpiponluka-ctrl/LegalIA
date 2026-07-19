import { siteConfig } from "@/site.config";
import { Brand } from "@/components/brand";

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <Brand />
        <div><p>{siteConfig.tagline}</p><span>{siteConfig.sections.footer.subtitle}</span></div>
        <span className="footer-project-label">Proyecto académico · 2026</span>
      </div>
      <div className="footer-links">
        <div><strong>Explorar</strong>{siteConfig.navigation.map((item) => <a key={item.href} href={item.href}>{item.label}</a>)}</div>
        <div><strong>Recursos</strong><a href="/informe-legalia.pdf" target="_blank">Informe académico</a><a href="#preguntas">Preguntas frecuentes</a><a href="#testimonios">Experiencias</a></div>
        <div><strong>Proyecto</strong><a href="#proyecto">Alcance de la demo</a><span>Empresa ficticia</span><span>Uso exclusivamente académico</span></div>
        <div><strong>Marco societario</strong><span>{siteConfig.legal.companyType}</span><span>{siteConfig.legal.regulation}</span><span>{siteConfig.legal.duration}</span></div>
      </div>
      <div className="footer-bottom"><span>© {new Date().getFullYear()} {siteConfig.legalName}</span><span>{siteConfig.legal.disclaimer}</span></div>
    </footer>
  );
}
