"use client";

import { FormEvent, useState } from "react";
import { siteConfig } from "@/site.config";
import { createWhatsAppUrl } from "@/lib/links";
import { Arrow } from "@/components/arrow";

export function Contact() {
  const [sent, setSent] = useState(false);
  const whatsappUrl = createWhatsAppUrl(siteConfig.contact.whatsapp, siteConfig.contact.whatsappMessage);
  const formCopy = siteConfig.sections.contactForm;

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    event.currentTarget.reset();
    setSent(true);
  }

  return (
    <section className="contact" id="contacto">
      <div className="contact-copy">
        <p className="kicker">{siteConfig.contact.eyebrow}</p>
        <h2>{siteConfig.contact.title}</h2>
        <p>{siteConfig.contact.description}</p>
        <div className="contact-data">
          <div><span>Correo</span><a href={`mailto:${siteConfig.contact.email}`}>{siteConfig.contact.email}</a></div>
          <div><span>Ubicación</span><strong>{siteConfig.contact.address}</strong></div>
          <div><span>Horario</span><strong>{siteConfig.contact.schedule}</strong></div>
          <div><span>Instagram</span><strong>{siteConfig.contact.instagram}</strong></div>
        </div>
        <a className="whatsapp-link" href={whatsappUrl} target="_blank" rel="noreferrer"><span>WA</span>Hablar por WhatsApp<Arrow /></a>
      </div>
      <div className="contact-form-wrap">
        <p className="card-label">{formCopy.eyebrow}</p>
        <h3>{formCopy.title}</h3>
        {sent ? (
          <div className="form-success" role="status"><span>✓</span><strong>{formCopy.successTitle}</strong><p>{formCopy.successText}</p><button type="button" onClick={() => setSent(false)}>Enviar otra consulta</button></div>
        ) : (
          <form onSubmit={handleSubmit}>
            <label><span>Nombre</span><input name="name" type="text" autoComplete="name" required placeholder="Tu nombre" /></label>
            <label><span>Correo corporativo</span><input name="email" type="email" autoComplete="email" required placeholder="nombre@empresa.cl" /></label>
            <label><span>Organización</span><input name="company" type="text" autoComplete="organization" required placeholder="Nombre de tu estudio o empresa" /></label>
            <label><span>Tamaño del equipo</span><select name="teamSize" defaultValue="" required><option value="" disabled>Selecciona una opción</option><option>1–5 personas</option><option>6–20 personas</option><option>21–50 personas</option><option>Más de 50 personas</option></select></label>
            <label className="field-full"><span>¿Qué necesitas mejorar?</span><textarea name="message" rows={4} required placeholder="Cuéntanos brevemente sobre tu operación actual" /></label>
            <button className="button button--gold field-full" type="submit">{formCopy.button} <Arrow /></button>
            <small className="field-full">{formCopy.privacyNote}</small>
          </form>
        )}
      </div>
    </section>
  );
}
