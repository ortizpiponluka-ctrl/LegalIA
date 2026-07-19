import Image from "next/image";
import { siteConfig } from "@/site.config";

export function Brand({ compact = false }: { compact?: boolean }) {
  return (
    <a className={`brand ${compact ? "brand--compact" : ""}`} href="#inicio" aria-label={`${siteConfig.name}, volver al inicio`}>
      <Image src={siteConfig.logo} width={48} height={48} alt="" priority={!compact} />
      <span>
        <strong>LEGAL<em>IA</em></strong>
        <small>S.A.</small>
      </span>
    </a>
  );
}
