"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { trackZlEvent } from "./ZlAnalytics";
import { ZlWhatsappIcon } from "./ZlCtaLink";
import { zlLinks } from "./zlPodologiaContent";

const sections = [
  ["Serviços e preços", "precos"],
  ["A clínica", "equipe"],
  ["Dúvidas", "duvidas"],
  ["Como chegar", "localizacao"],
];

export function ZlClinicHeader({ home = false }: { home?: boolean }) {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const base = home ? "" : "/";
  return (
    <header
      className="clinic-header"
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          setOpen(false);
          toggle.current?.focus();
        }
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
    >
      <div className="clinic-width">
        <a
          href={home ? "#top" : "/"}
          className="clinic-brand"
          aria-label="ZL Podologia · Início"
          onClick={() => setOpen(false)}
        >
          <span>
            <Image
              src="/zl-podologia/brand/zl-logo-green-seal-2026-04-26.png"
              width={104}
              height={104}
              alt="Logo da ZL Podologia"
            />
          </span>
          ZL Podologia
        </a>
        <button
          ref={toggle}
          type="button"
          aria-controls="clinic-nav"
          aria-expanded={open}
          className="clinic-toggle"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          onClick={() => setOpen(!open)}
        >
          <svg
            width="25"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            aria-hidden="true"
          >
            <path
              d={open ? "M5 5l14 14M19 5L5 19" : "M2 6h20M2 12h20M2 18h20"}
            />
          </svg>
        </button>
        <nav id="clinic-nav" aria-label="Navegação principal" data-open={open}>
          {sections.map(([label, id]) => (
            <a key={id} href={base + "#" + id} onClick={() => setOpen(false)}>
              {label}
            </a>
          ))}
        </nav>
        <a
          className="clinic-book"
          href={zlLinks.whatsappTopbar}
          target="_blank"
          rel="noreferrer"
          onClick={() => trackZlEvent("wa_click", { source: "topbar_mini" })}
        >
          <ZlWhatsappIcon /> Agendar
        </a>
      </div>
    </header>
  );
}
