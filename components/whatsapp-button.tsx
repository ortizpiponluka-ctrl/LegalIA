import { siteConfig } from "@/site.config";
import { createWhatsAppUrl } from "@/lib/links";

export function WhatsAppButton() {
  const url = createWhatsAppUrl(siteConfig.contact.whatsapp, siteConfig.contact.whatsappMessage);
  return <a className="floating-whatsapp" href={url} target="_blank" rel="noreferrer" aria-label="Contactar por WhatsApp"><span>WA</span><i>¿Hablamos?</i></a>;
}
