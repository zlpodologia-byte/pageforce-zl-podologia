import Image from "next/image";
import { Botanical } from "./Botanical";
import { ClinicAccent } from "./ClinicAccent";
import { ZlPinIcon, ZlPrimaryLink, ZlSecondaryLink, ZlWhatsappIcon } from "./ZlCtaLink";
import { zlLinks } from "./zlPodologiaContent";
import type { ZlSeoLandingPageDefinition } from "./zlSeoLandingTypes";

type Guide = Pick<ZlSeoLandingPageDefinition,
  "eyebrow" | "h1" | "intro" | "prices" | "ctaLabel" | "routeHref" |
  "locationNote" | "heroImage" | "heroAlt"
>;

export function GuideHero({ page, whatsappHref }: { page: Guide; whatsappHref: string }) {
  const locality = page.h1.split("para pacientes ")[1] ?? "em Fortaleza";
  return (
    <>
      <section className="guide-hero mx-auto grid">
        <div>
          <p className="guide-eyebrow"><ZlPinIcon />{page.eyebrow}</p>
          <h1><ClinicAccent text={page.h1} phrase={locality} /></h1>
          <p className="guide-intro">{page.intro}</p>
          <div className="clinic-tariff">
            {page.prices.map(({ label, value }) => (
              <div key={label}>
                <p><span>{label}:</span>{" "}<strong>{value}</strong></p>
              </div>
            ))}
          </div>
          <div className="flex gap-3" data-cta-placement="hero">
            <ZlPrimaryLink href={whatsappHref} label={page.ctaLabel} icon={<ZlWhatsappIcon />} />
            <ZlSecondaryLink href={page.routeHref ?? zlLinks.maps} label="Ver rota" icon={<ZlPinIcon />} />
          </div>
          <p className="clinic-time">Terça a sexta, 9h às 16h · Sábado, 9h às 12h</p>
          <p className="guide-note">{page.locationNote}</p>
        </div>
        <figure className="clinic-art">
          <div className="guide-photo">
            <Image
              src={page.heroImage}
              alt={page.heroAlt}
              quality={78}
              fill
              loading="eager"
              fetchPriority="high"
              sizes="(min-width: 961px) min(40vw, 600px), (min-width: 690px) 620px, 90vw"
              className="object-cover"
            />
          </div>
          <span className="clinic-sprig" aria-hidden="true" />
          <Botanical />
        </figure>
      </section>
      <nav className="guide-index" aria-label="Nesta página" data-cta-placement="guide">
        <a href="#orientacoes">Orientações</a>
        <a href="#etapas">Etapas</a>
        <a href="#perguntas">Dúvidas</a>
        <a href={whatsappHref} target="_blank" rel="noreferrer" aria-label="Agendar pelo WhatsApp">
          <ZlWhatsappIcon /><span>Agendar</span>
        </a>
      </nav>
    </>
  );
}
