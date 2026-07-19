import type { CSSProperties, ReactNode } from "react";
import { siteMetadata } from "@/config/seo";
import { siteConfig } from "@/site.config";
import "@fontsource/manrope/400.css";
import "@fontsource/manrope/500.css";
import "@fontsource/manrope/600.css";
import "@fontsource/manrope/700.css";
import "@fontsource/cormorant-garamond/400.css";
import "@fontsource/cormorant-garamond/500.css";
import "@fontsource/cormorant-garamond/600.css";
import "./globals.css";

export const metadata = siteMetadata;

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  const brandColors = {
    "--brand-navy": siteConfig.colors.navy,
    "--brand-gold": siteConfig.colors.gold,
    "--brand-paper": siteConfig.colors.paper,
    "--brand-cream": siteConfig.colors.cream,
  } as CSSProperties;

  return (
    <html lang="es">
      <body style={brandColors}>{children}</body>
    </html>
  );
}
