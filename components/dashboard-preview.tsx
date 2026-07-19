"use client";

import { useState } from "react";
import { Brand } from "@/components/brand";

const cases = [
  { id: "C-1842", name: "Inversiones Litoral", court: "2° Juzgado Civil", status: "Audiencia", day: "22", month: "JUL" },
  { id: "C-1798", name: "Comercial Andina", court: "Corte de Apelaciones", status: "En acuerdo", day: "28", month: "JUL" },
  { id: "C-1731", name: "Fundación Horizonte", court: "Juzgado Laboral", status: "Contestación", day: "04", month: "AGO" },
];

export function DashboardPreview() {
  const [activeCase, setActiveCase] = useState(0);
  const selectedCase = cases[activeCase];

  return (
    <div className="product-preview" aria-label="Vista demostrativa de la plataforma LegalIA">
      <div className="preview-glow" />
      <div className="app-window">
        <aside className="app-sidebar">
          <Brand compact />
          <div className="side-icons" aria-hidden="true"><span className="active">⌂</span><span>▤</span><span>◷</span><span>□</span></div>
          <div className="avatar">FF</div>
        </aside>
        <div className="app-main">
          <div className="app-top">
            <div><small>Buenos días, Francisca</small><strong>Panel jurídico</strong></div>
            <span className="notification" aria-label="1 notificación">●</span>
          </div>
          <div className="app-stats">
            <div><span>Causas activas</span><strong>28</strong><small>+3 este mes</small></div>
            <div><span>Plazos próximos</span><strong>06</strong><small>7 días</small></div>
            <div><span>Documentos</span><strong>142</strong><small>Organizados</small></div>
          </div>
          <div className="app-content">
            <div className="case-list">
              <div className="app-section-title"><strong>Causas recientes</strong><span>Ver todo</span></div>
              {cases.map((item, index) => (
                <button key={item.id} className={activeCase === index ? "active" : ""} type="button" onClick={() => setActiveCase(index)}>
                  <span className="case-mark">{item.name.charAt(0)}</span>
                  <span><strong>{item.name}</strong><small>{item.id} · {item.court}</small></span>
                  <i>{item.status}</i>
                </button>
              ))}
            </div>
            <div className="deadline-card">
              <div className="app-section-title"><strong>Próximo plazo</strong><span>Chile</span></div>
              <div className="date-block"><span>{selectedCase.day}</span><strong>{selectedCase.month}</strong></div>
              <p>{selectedCase.status}</p>
              <strong>{selectedCase.name}</strong>
              <small>{selectedCase.court}</small>
              <div className="ai-note"><b>IA</b><span>Resumen preparado para revisión profesional.</span></div>
            </div>
          </div>
        </div>
      </div>
      <div className="floating-alert"><span>✓</span><div><strong>Plazo actualizado</strong><small>Calendario sincronizado</small></div></div>
    </div>
  );
}
