"use client";

import { useState } from "react";
import { siteConfig } from "@/site.config";
import { useScrollState } from "@/hooks/use-scroll-state";
import { Brand } from "@/components/brand";

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const isScrolled = useScrollState();

  return (
    <header className={`site-header ${isScrolled ? "site-header--scrolled" : ""}`}>
      <Brand />
      <button
        className="menu-toggle"
        type="button"
        aria-expanded={menuOpen}
        aria-controls="main-navigation"
        aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
        onClick={() => setMenuOpen((current) => !current)}
      >
        <span /><span /><span />
      </button>
      <nav id="main-navigation" className={menuOpen ? "is-open" : ""} aria-label="Navegación principal">
        {siteConfig.navigation.map((item) => (
          <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>{item.label}</a>
        ))}
      </nav>
      <span className="header-project-label">Proyecto académico</span>
    </header>
  );
}
