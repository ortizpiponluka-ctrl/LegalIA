import { siteConfig } from "@/site.config";
import { Arrow } from "@/components/arrow";

export function Contact() {
  return (
    <section className="contact project-closing" id="proyecto">
      <div className="contact-copy">
        <p className="kicker">{siteConfig.contact.eyebrow}</p>
        <h2>{siteConfig.contact.title}</h2>
        <p>{siteConfig.contact.description}</p>
        <div className="project-facts">
          <div><span>Naturaleza</span><strong>Empresa ficticia</strong></div>
          <div><span>Finalidad</span><strong>Evaluación académica</strong></div>
          <div><span>Cátedra</span><strong>Derecho Societario</strong></div>
          <div><span>Año</span><strong>2026</strong></div>
        </div>
      </div>
      <div className="contact-form-wrap project-scope">
        <p className="card-label">Alcance de la demostración</p>
        <h3>Una propuesta diseñada para explicar, explorar y presentar.</h3>
        <p>Este sitio simula la presencia digital de LegalIA S.A. y permite recorrer de forma interactiva su idea de negocio, estructura societaria y propuesta tecnológica.</p>
        <ul>
          <li><span>01</span><div><strong>Sin servicios reales</strong><p>No recibe solicitudes, contrataciones ni información de potenciales clientes.</p></div></li>
          <li><span>02</span><div><strong>Contenido demostrativo</strong><p>Los productos, testimonios, datos y funcionalidades forman parte de una simulación académica.</p></div></li>
          <li><span>03</span><div><strong>Documento de respaldo</strong><p>El informe escrito reúne la fundamentación jurídica y empresarial del proyecto.</p></div></li>
        </ul>
        <a className="button button--dark" href="/informe-legalia.pdf" target="_blank" rel="noreferrer">Revisar informe académico <Arrow /></a>
      </div>
    </section>
  );
}
