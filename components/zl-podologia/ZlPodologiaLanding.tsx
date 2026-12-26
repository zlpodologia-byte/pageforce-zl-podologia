"use client";

import Image from "next/image";
import { useCallback, useRef, useState } from "react";
import { Reveal } from "./ClinicReveal";
import {
  ZlAnalytics,
  trackZlEvent,
} from "@/components/zl-podologia/ZlAnalytics";
import { ZlCookieBanner } from "@/components/zl-podologia/ZlCookieBanner";
import { ZlPinIcon, ZlWhatsappIcon } from "@/components/zl-podologia/ZlCtaLink";
import { ZlIngrownStoryteller } from "@/components/zl-podologia/ZlIngrownStoryteller";
import {
  ZlFaqSection,
  ZlFinalCtaSection,
  ZlMobileStickyCta,
} from "@/components/zl-podologia/ZlLandingSections";
import { ZlCasesSection } from "@/components/zl-podologia/ZlCasesSection";
import {
  ZlAmbienteSection,
  ZlBiosafetySection,
  ZlDiagnosticQuiz,
  ZlHeroJourneySection,
} from "@/components/zl-podologia/ZlNewSections";
import { ZlTeamSection } from "@/components/zl-podologia/ZlTeamSection";
import {
  ZlDecisionGuideSection,
  ZlLegitimacySection,
} from "@/components/zl-podologia/ZlTopFlowSections";
import { ZlValueSection } from "@/components/zl-podologia/ZlValueSection";

import { ZlSeoClusterSection } from "@/components/zl-podologia/ZlSeoClusterSection";
import { ZlServiceExplorer } from "@/components/zl-podologia/ZlServiceExplorer";
import { ZlSmoothScroll } from "@/components/zl-podologia/ZlSmoothScroll";
import { BodyText } from "@/components/zl-podologia/system";
import {
  ZL_MAIN_SERVICE_IDS,
  zlHeroMicroReview,
  zlHeroProof,
  zlLinks,
  type ZlServiceId,
} from "@/components/zl-podologia/zlPodologiaContent";
import { ZlFooterSection } from "@/components/zl-podologia/ZlFooterSection";
import { ZlOpenStatus } from "@/components/zl-podologia/ZlOpenStatus";

const DEFAULT_SERVICE_ID: ZlServiceId = ZL_MAIN_SERVICE_IDS[0];

import { Botanical } from "./Botanical";
import { ZlClinicHeader } from "./ZlClinicHeader";
import {
  ZL_GOOGLE_RATING,
  ZL_GOOGLE_REVIEW_COUNT,
  zlLocation,
  zlPricing,
  zlProfessionals,
  buildWhatsappLink,
} from "./zlPodologiaContent";
const photos = [
  {
    src: zlProfessionals[0].photo.src,
    alt: "Zucarina, podóloga da ZL Podologia Fortaleza, em atendimento clínico com jaleco branco, touca, máscara, óculos e luvas, segurando o pé da paciente com precisão",
    title: "Zucarina",
    note: "Podóloga responsável",
  },
  {
    src: "/zl-podologia/social/edited-pro/ambiente/sala-wide-institucional-pro.jpg",
    alt: "Sala de atendimento da ZL Podologia",
    title: "A clínica",
    note: "Galeria José Bernardo, sala 5",
  },
  {
    src: zlProfessionals[1].photo.src,
    alt: zlProfessionals[1].photo.alt,
    title: "Jannié",
    note: "Reflexoterapeuta podal",
  },
];

function Portrait() {
  const [index, change] = useState(0);
  const [shown, setShown] = useState(0);
  const photo = photos[shown];
  const start = useRef<{ x: number; y: number } | null>(null);
  function advance(delta: number) {
    change((current) => (current + delta + photos.length) % photos.length);
  }
  return (
    <figure
      className="clinic-portrait"
      aria-label="Conheça a clínica"
      onTouchStart={(event) => {
        const point = event.touches[0];
        start.current =
          event.touches.length === 1 &&
          !(event.target as Element).closest("button")
            ? { x: point.clientX, y: point.clientY }
            : null;
      }}
      onTouchCancel={() => {
        start.current = null;
      }}
      onTouchEnd={(event) => {
        const origin = start.current;
        start.current = null;
        if (!origin) return;
        const point = event.changedTouches[0];
        const dx = point.clientX - origin.x;
        if (
          Math.abs(dx) > 44 &&
          Math.abs(dx) > Math.abs(point.clientY - origin.y) * 1.6
        )
          advance(dx < 0 ? 1 : -1);
      }}
    >
      {photos.map((item, i) => {
        if (i !== index && i !== shown) return null;
        return (
          <Image
            key={item.src}
            src={item.src}
            alt={i === shown ? item.alt : ""}
            fill
            loading="eager"
            fetchPriority={i === 0 ? "high" : "auto"}
            quality={78}
            sizes="(max-width: 760px) 100vw, (max-width: 1500px) 50vw, 720px"
            className={i === shown ? "portrait-current" : "portrait-loading"}
            onLoad={() => {
              if (index === i) setShown(i);
            }}
            onError={() => {
              if (index === i) change(shown);
            }}
          />
        );
      })}
      <figcaption>
        <span aria-live="polite">
          <strong key={photo.title}>{photo.title}</strong>
          {photo.note}
        </span>
        {[-1, 1].map((delta) => (
          <button
            type="button"
            key={delta}
            aria-label={delta < 0 ? "Foto anterior" : "Próxima foto"}
            onClick={() => advance(delta)}
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              stroke="currentColor"
              fill="none"
              strokeWidth="1.6"
              aria-hidden="true"
              style={{ transform: delta < 0 ? "rotate(180deg)" : undefined }}
            >
              <path d="M3 12h17M13 5l7 7-7 7" />
            </svg>
          </button>
        ))}
      </figcaption>
    </figure>
  );
}

function Hero() {
  return (
    <>
      <section className="clinic-hero clinic-width">
        <div className="clinic-intro">
          <p className="clinic-kicker">
            <ZlPinIcon /> Parquelândia · Fortaleza, CE
          </p>
          <h1>
            Podologia clínica
            <br />
            <em>em Fortaleza</em>
          </h1>
          <p className="clinic-lead">
            Da unha encravada à limpeza dos pés, você recebe atendimento
            individual com hora marcada.
          </p>
          <div className="clinic-actions">
            <a
              className="clinic-book"
              href={zlLinks.whatsapp}
              target="_blank"
              rel="noreferrer"
              onClick={() =>
                trackZlEvent("wa_click", { source: "hero_primary" })
              }
            >
              <ZlWhatsappIcon /> Agendar pelo WhatsApp
            </a>
            <a className="clinic-text" href="#precos">
              Ver preços <span aria-hidden="true">↓</span>
            </a>
          </div>
          <a
            href={zlLinks.googleBusinessProfile}
            target="_blank"
            rel="noreferrer"
            className="clinic-stars"
          >
            <span aria-hidden="true">★★★★★</span> <b>{ZL_GOOGLE_RATING}</b>{" "}
            <i /> {ZL_GOOGLE_REVIEW_COUNT} avaliações no Google
          </a>
        </div>
        <div className="clinic-art">
          <Portrait />
          <Botanical />
          <svg
            className="clinic-sprig"
            aria-hidden="true"
            viewBox="0 0 156 190"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
          >
            <path d="M18 183Q49 68 141 9M36 132Q32 93 18 69M52 99Q76 80 101 76M78 63Q78 43 68 21" />
            <path d="M34 126Q-3 109 13 56Q43 80 34 126ZM56 96Q73 58 116 72Q94 101 56 96ZM78 60Q52 43 64 7Q92 28 78 60ZM101 41Q111 9 148 4Q139 36 101 41Z" />
          </svg>
        </div>
      </section>
      <div className="clinic-ribbon" id="localizacao">
        <div className="clinic-width">
          <div>
            <ZlPinIcon />
            <p>
              <strong>{zlLocation.address}</strong>
              {zlLocation.landmark} · Parquelândia
            </p>
          </div>
          <div>
            <svg
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="1.5"
              fill="none"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="9" />
              <path d="M12 6v6l4 2" />
            </svg>
            <p>
              <strong>Terça a sexta, das 9h às 16h</strong>Sábado, das 9h às 12h
            </p>
          </div>
          <a
            href={zlLinks.maps}
            target="_blank"
            rel="noreferrer"
            onClick={() => trackZlEvent("maps_click", { source: "hero" })}
          >
            Como chegar <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </>
  );
}

const guides = [
  [
    "Unha encravada",
    "Grau 1 a partir de R$ 150 · Graus 2 e 3 a partir de R$ 200",
    "/unha-encravada-fortaleza",
  ],
  ["Fungos nas unhas", "R$ 100 por unha, por sessão", "/onicomicose-fortaleza"],
  [
    "Limpeza dos pés",
    "Podoprofilaxia a partir de R$ 100 no Pix ou dinheiro",
    "/podoprofilaxia-fortaleza",
  ],
  [
    "Órtese ungueal",
    "Simples R$ 60 · Metálica R$ 100 por unha",
    "/ortonixia-fortaleza",
  ],
  ["Pés e diabetes", "R$ 120 por atendimento", "/pe-diabetico-fortaleza"],
  [
    "Reflexologia podal",
    "Relaxante R$ 80 a R$ 100 · Terapêutica R$ 100 a R$ 150",
    "/reflexologia-podal-fortaleza",
  ],
  ["Massagem nos pés", "R$ 100 a R$ 150", "/massagem-relaxante-pes-fortaleza"],
];

function PriceGuide() {
  return (
    <section id="precos" className="clinic-width clinic-block clinic-columns">
      <div>
        <p className="clinic-kicker">Serviços e preços</p>
        <h2>
          Qual cuidado <em>você procura?</em>
        </h2>
        <p>
          A triagem pelo WhatsApp é gratuita. A profissional confirma o valor
          após avaliar seu caso. Pergunte sobre o retorno antes de agendar.
        </p>
        <a
          href={buildWhatsappLink(
            "Olá! Gostaria de confirmar o valor do atendimento e se inclui retorno.",
            "packages",
          )}
          target="_blank"
          rel="noreferrer"
          className="clinic-text"
          onClick={() =>
            trackZlEvent("wa_click", {
              source: "packages",
              placement: "precos",
            })
          }
        >
          Consultar valores <span aria-hidden="true">↗</span>
        </a>
      </div>
      <div className="clinic-prices">
        {guides.map(([label, price, href]) => (
          <a key={href} href={href}>
            <span>
              <strong>{label}</strong>
              {price}
            </span>
            <span aria-hidden="true">↗</span>
          </a>
        ))}
        <details>
          <summary>Tabela completa e formas de pagamento</summary>
          <dl>
            {zlPricing.map((row) => (
              <div key={row.label}>
                <dt>{row.label}</dt>
                <dd>{row.price}</dd>
              </div>
            ))}
          </dl>
          <p>
            Dinheiro, Pix ou cartão. Confirme as condições do cartão com a
            clínica.
          </p>
        </details>
      </div>
    </section>
  );
}

export function ZlPodologiaLanding() {
  // Lifted state: Symptom grid picks a service, ServiceExplorer reads it.
  const [activeServiceId, setActiveServiceId] =
    useState<ZlServiceId>(DEFAULT_SERVICE_ID);

  const handlePickSymptom = useCallback((serviceId: ZlServiceId) => {
    setActiveServiceId(serviceId);
    requestAnimationFrame(() => {
      const el = document.getElementById("service-summary");
      el?.focus({ preventScroll: true });
      el?.scrollIntoView({ behavior: "instant", block: "start" });
    });
  }, []);

  return (
    <div id="top" className="clinic">
      <ZlSmoothScroll />
      <div className="zl-grain" aria-hidden="true" />
      <ZlAnalytics />
      <ZlClinicHeader home />
      <main>
        <Hero />
        <ZlCookieBanner />
        <div className="clinic-width clinic-shortcuts">
          <ZlHeroDecisionBand onPick={handlePickSymptom} />
          <nav aria-label="Explore a clínica" className="clinic-index">
            <a href="#servicos">Serviços</a>
            <a href="#storyteller-encravada">Tratamentos</a>
            <a href="#biosseguranca">Biossegurança</a>
            <a href="#ambiente">Ambiente</a>
            <a href="#equipe">Equipe</a>
            <a href="#quiz">Para você</a>
            <a href="#fechar">Contato</a>
          </nav>
        </div>
        <PriceGuide />
        <section id="cuidado" className="clinic-width clinic-block">
          <div className="clinic-columns">
            <div>
              <p className="clinic-kicker">Atendimento clínico · Fortaleza</p>
              <h2>
                Tratamento especializado para a <em>saúde dos seus pés.</em>
              </h2>
              <p>
                Atendimento delicado e real. Precisa de um encaixe hoje?
                Consulte a disponibilidade antes de sair.
              </p>
              <ZlOpenStatus variant="inline" className="mt-4 text-sm" />
            </div>
            <div>
              <BodyText
                as="p"
                size="md"
                className="max-w-[48ch] text-[0.96rem] leading-[1.62] text-[#6F746F] sm:text-[1rem]"
              >
                Podologia clínica especializada em onicocriptose, onicomicose,
                podoprofilaxia, órtese ungueal, laserterapia, verruga plantar,
                tungíase e reflexologia podal. Avaliação clínica no atendimento,
                procedimentos seguros e acompanhamento orientado, com foco na
                saúde dos pés.
              </BodyText>

              <Reveal
                as="figure"
                delay={180}
                className="mt-7 max-w-[48ch] border-l border-[#0F6B46]/70 pl-5"
              >
                <blockquote
                  className="text-[0.92rem] italic leading-[1.55] text-[#6F746F]"
                  style={{ fontFamily: "var(--font-display)", fontWeight: 400 }}
                >
                  &ldquo;{zlHeroMicroReview.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-2 text-[0.74rem] uppercase tracking-[0.18em] text-[#6F746F]">
                  - {zlHeroMicroReview.author}, {zlHeroMicroReview.source}
                </figcaption>
              </Reveal>
            </div>
          </div>{" "}
          <div className="mt-7 grid gap-5 border-t border-[#D9DAD7] pt-5 sm:grid-cols-3">
            {zlHeroProof.map((item, idx) => (
              <Reveal key={item.label} as="div" delay={220 + idx * 40}>
                <p className="text-[0.62rem] uppercase tracking-[0.26em] text-[#6F746F]">
                  {item.label}
                </p>
                <p
                  className="mt-2 text-[clamp(1.5rem,2.4vw,2.1rem)] leading-none tracking-[-0.02em] text-[#26302B]"
                  style={{
                    fontFamily: "var(--font-display)",
                    fontWeight: 400,
                  }}
                >
                  {item.value}
                </p>
                <p className="mt-2 text-[0.84rem] leading-[1.55] text-[#6F746F]">
                  {item.caption}
                </p>
              </Reveal>
            ))}
          </div>
        </section>
        <ZlLegitimacySection />
        <ZlDecisionGuideSection
          activeId={activeServiceId}
          onPick={handlePickSymptom}
        />
        <ZlServiceExplorer
          activeId={activeServiceId}
          onChange={setActiveServiceId}
        />
        <ZlIngrownStoryteller />
        <ZlBiosafetySection />
        <ZlAmbienteSection />
        <ZlTeamSection />
        <ZlHeroJourneySection />
        <ZlCasesSection />
        <ZlValueSection />
        <ZlSeoClusterSection />
        <ZlDiagnosticQuiz />
        <div id="duvidas">
          <ZlFaqSection />
        </div>
        <ZlFinalCtaSection />
      </main>
      <ZlProjectCredits />
      <ZlFooterSection />
      <ZlMobileStickyCta />
    </div>
  );
}
function ZlProjectCredits() {
  return (
    <section
      id="creditos"
      aria-labelledby="zl-project-credits-title"
      className="border-t border-[#D9DAD7] bg-[#EFEAE4] px-5 py-8 sm:px-8 sm:py-9 lg:px-14 lg:py-10"
    >
      <div className="mx-auto max-w-[1180px]">
        <div className="flex flex-col gap-5 rounded-[1rem] border border-white/15 bg-[#091116] px-5 py-5 text-[#FFFDF8] shadow-[0_18px_48px_rgba(9,17,22,0.18)] sm:px-7 sm:py-6 md:flex-row md:items-center md:justify-between md:gap-8">
          <div className="max-w-[54rem]">
            <p className="text-[0.64rem] font-semibold uppercase tracking-[0.2em] text-[#9FAEAA]">
              Quem respondeu pela entrega
            </p>
            <h2
              id="zl-project-credits-title"
              className="mt-2 text-[clamp(1.45rem,2.6vw,2rem)] leading-tight text-[#FFFDF8]"
              style={{ fontFamily: "var(--font-display)", fontWeight: 400 }}
            >
              Este site tem nome e responsável.
            </h2>
            <p className="mt-2 max-w-[58ch] text-[0.84rem] leading-relaxed text-white/75 sm:text-[0.9rem]">
              Yuri Queiroz, da PageForce, conduziu o desenvolvimento deste site.
              A PageForce respondeu pela estratégia digital e pela presença
              online.
            </p>
          </div>

          <div className="flex shrink-0 flex-col gap-2 sm:flex-row md:flex-col lg:flex-row">
            <a
              href="https://yuriqueiroz.com.br/sobre"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Conheça Yuri Queiroz"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md border border-white/30 px-4 py-3 text-sm font-semibold text-[#FFFDF8] outline-none transition hover:border-white focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2 focus-visible:ring-offset-[#091116]"
            >
              Yuri Queiroz <span aria-hidden="true">↗</span>
            </a>
            <a
              href="https://pageforce.com.br/sobre/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Conheça a PageForce"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-[#25D366] px-4 py-3 text-sm font-bold text-[#092415] outline-none transition hover:bg-[#36DF78] focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#091116]"
            >
              Conheça a PageForce <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
const heroDecisionItems: readonly {
  label: string;
  body: string;
  serviceId?: ZlServiceId;
  href: string;
  icon: "pain" | "fungus" | "care" | "whatsapp";
}[] = [
  {
    label: "Estou com dor",
    body: "Unha encravada, inflamação ou dor ao calçar.",
    serviceId: "ingrown",
    href: "#servicos",
    icon: "pain",
  },
  {
    label: "Quero tratar fungos",
    body: "Unha amarelada, grossa, frágil ou com odor.",
    serviceId: "fungus",
    href: "#servicos",
    icon: "fungus",
  },
  {
    label: "Quero manutenção",
    body: "Limpeza e prevenção para manter os pés saudáveis.",
    serviceId: "podoprofilaxia",
    href: "#servicos",
    icon: "care",
  },
  {
    label: "Falar no WhatsApp",
    body: "Explique a queixa e receba direcionamento.",
    href: zlLinks.whatsapp,
    icon: "whatsapp",
  },
];

function ZlHeroDecisionBand({
  onPick,
  variant = "wide",
  className = "",
}: {
  onPick: (serviceId: ZlServiceId) => void;
  variant?: "inline" | "wide";
  className?: string;
}) {
  const isInline = variant === "inline";
  const wrapperClassName = isInline
    ? "mt-5 overflow-hidden rounded-[0.75rem] border border-[#D9DAD7] bg-[#D9DAD7] shadow-[0_16px_38px_rgba(23,79,63,0.045)]"
    : "mt-9 overflow-hidden border-y border-[#D9DAD7] bg-white/72 shadow-[0_18px_50px_rgba(23,79,63,0.05)] backdrop-blur-sm";
  const gridClassName = isInline
    ? "grid grid-cols-2 gap-px"
    : "grid divide-y divide-[#D9DAD7] sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4";
  const serviceLinkClassName = isInline
    ? "group flex min-h-[4.85rem] items-center gap-3 bg-white/84 px-3 py-3 text-left transition-colors duration-300 hover:bg-[#F8F7F4] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#0F6B46]"
    : "group flex min-h-[6.25rem] items-center gap-3 px-4 py-4 text-left transition-colors duration-300 hover:bg-[#F8F7F4] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#0F6B46] sm:px-5";
  const whatsappLinkClassName = isInline
    ? "group flex min-h-[4.85rem] items-center gap-3 bg-[#174F3F] px-3 py-3 text-left text-white transition-colors duration-300 hover:bg-[#0F6B46] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-white"
    : "group flex min-h-[6.25rem] items-center gap-3 bg-[#174F3F] px-4 py-4 text-left text-white transition-colors duration-300 hover:bg-[#0F6B46] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-white sm:px-5";
  const serviceBodyClassName = isInline
    ? "mt-1 hidden text-[0.72rem] leading-[1.38] text-[#6F746F] min-[520px]:block"
    : "mt-1 block text-[0.72rem] leading-[1.38] text-[#6F746F]";
  const whatsappBodyClassName = isInline
    ? "mt-1 hidden text-[0.72rem] leading-[1.38] text-white/72 min-[520px]:block"
    : "mt-1 block text-[0.72rem] leading-[1.38] text-white/72";

  return (
    <nav
      aria-label="Atalhos para direcionar o atendimento"
      className={`${wrapperClassName} ${className}`}
    >
      <div className={gridClassName}>
        {heroDecisionItems.map((item) => {
          const serviceId = item.serviceId;
          const content = (
            <>
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[0.45rem] border border-[#D9DAD7] bg-[#F8F7F4] text-[#0F6B46]">
                <ZlHeroDecisionIcon kind={item.icon} />
              </span>
              <span className="min-w-0">
                <span className="block text-[0.78rem] font-medium leading-[1.18] text-[#26302B]">
                  {item.label}
                </span>
                <span className={serviceBodyClassName}>{item.body}</span>
              </span>
            </>
          );

          if (serviceId) {
            return (
              <a
                key={item.label}
                href={item.href}
                onClick={(event) => {
                  event.preventDefault();
                  onPick(serviceId);
                  trackZlEvent("service_select", {
                    source: "hero_decision_band",
                    service: serviceId,
                  });
                }}
                className={serviceLinkClassName}
              >
                {content}
              </a>
            );
          }

          return (
            <a
              key={item.label}
              href={item.href}
              target="_blank"
              rel="noreferrer"
              onClick={() =>
                trackZlEvent("wa_click", { source: "hero_decision_band" })
              }
              className={whatsappLinkClassName}
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[0.45rem] border border-white/20 bg-white/10 text-white">
                <ZlHeroDecisionIcon kind={item.icon} />
              </span>
              <span className="min-w-0">
                <span className="block text-[0.78rem] font-medium leading-[1.18]">
                  {item.label}
                </span>
                <span className={whatsappBodyClassName}>{item.body}</span>
              </span>
            </a>
          );
        })}
      </div>
    </nav>
  );
}
function ZlHeroDecisionIcon({
  kind,
}: {
  kind: "pain" | "fungus" | "care" | "whatsapp";
}) {
  if (kind === "whatsapp") return <ZlWhatsappIcon />;

  if (kind === "fungus") {
    return (
      <svg
        viewBox="0 0 24 24"
        className="h-4 w-4"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M12 4.2c3.4 1.7 5.1 4.2 5.1 7.2 0 3.4-2.2 6.1-5.1 8.4-2.9-2.3-5.1-5-5.1-8.4 0-3 1.7-5.5 5.1-7.2Z"
          stroke="currentColor"
          strokeWidth="1.7"
        />
        <path
          d="M9.3 12.2h5.4M10.3 15h3.4"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (kind === "care") {
    return (
      <svg
        viewBox="0 0 24 24"
        className="h-4 w-4"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M12 5.2v13.6M5.2 12h13.6"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M7.4 7.4c2.6-2.6 6.8-2.6 9.2 0 2.6 2.6 2.6 6.8 0 9.2-2.4 2.6-6.6 2.6-9.2 0-2.6-2.4-2.6-6.6 0-9.2Z"
          stroke="currentColor"
          strokeWidth="1.5"
        />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden="true">
      <path
        d="M8.5 4.4c2.6 1.2 4.2 3.3 4.2 6.1v2.1c0 2.4 1.3 3.5 3.3 3.5h.5c1.4 0 2.3.9 2.3 2.1 0 1.1-.8 1.9-2.1 1.9h-2.3c-3.9 0-7.1-3-7.1-7V7.3c0-1.5.4-2.4 1.2-2.9Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M10.3 8.4h.1M10.4 11.2h.1M11 14h.1"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}
