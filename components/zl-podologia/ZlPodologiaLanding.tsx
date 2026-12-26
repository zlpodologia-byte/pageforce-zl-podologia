"use client";

import Image from "next/image";
import { useState } from "react";
import { ZlCookieBanner } from "./ZlCookieBanner";
import { ZlAnalytics, trackZlEvent } from "./ZlAnalytics";
import { ZlClinicHeader } from "./ZlClinicHeader";
import { ZlWhatsappIcon, ZlPinIcon } from "./ZlCtaLink";
import { ZlMobileStickyCta } from "./ZlLandingSections";
import {
  ZlAmbienteSection,
  ZlBiosafetySection,
  ZlDiagnosticQuiz,
} from "./ZlNewSections";
import { ZlIngrownStoryteller } from "./ZlIngrownStoryteller";
import { ZlCasesSection } from "./ZlCasesSection";
import { ZlServiceExplorer } from "./ZlServiceExplorer";
import { ZlFooterSection } from "./ZlFooterSection";
import { zlSeoServiceLinks, zlSeoNeighborhoodLinks } from "./zlSeoClusterLinks";
import {
  ZL_GOOGLE_RATING,
  ZL_GOOGLE_REVIEW_COUNT,
  zlLinks,
  zlFaq,
  zlLocation,
  zlPricing,
  zlProfessionals,
  zlTestimonials,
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
  const photo = photos[index];
  return (
    <figure className="clinic-portrait" aria-label="Conheça a clínica">
      <Image
        key={photo.src}
        src={photo.src}
        alt={photo.alt}
        fill
        loading="eager"
        fetchPriority={index === 0 ? "high" : "auto"}
        quality={78}
        sizes="(max-width: 760px) 100vw, (max-width: 1500px) 50vw, 720px"
      />
      <figcaption>
        <span aria-live="polite">
          <strong>{photo.title}</strong>
          {photo.note}
        </span>
        {[-1, 1].map((delta) => (
          <button
            type="button"
            key={delta}
            aria-label={delta < 0 ? "Foto anterior" : "Próxima foto"}
            onClick={() =>
              change((index + delta + photos.length) % photos.length)
            }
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

function Clinic() {
  return (
    <section id="equipe" className="clinic-team">
      <div className="clinic-width clinic-block clinic-columns">
        <Image
          src="/zl-podologia/social/edited-pro/ambiente/sala-wide-institucional-pro.jpg"
          width={900}
            quality={78}
          height={760}
          sizes="(max-width: 760px) 100vw, 45vw"
          alt="Interior da sala da ZL Podologia na Galeria José Bernardo"
        />
        <div>
          <p className="clinic-kicker">A clínica</p>
          <h2>
            Quem cuida <em>dos seus pés</em>
          </h2>
          {zlProfessionals.map((person) => (
            <details key={person.name}>
              <summary>
                {person.name} · {person.role}
              </summary>
              <p>{person.bio}</p>
            </details>
          ))}
          <blockquote>
            “{zlTestimonials[2].body}”
            <cite>{zlTestimonials[2].firstName} · Google</cite>
          </blockquote>
        </div>
      </div>
    </section>
  );
}

function Guides() {
  return (
    <section
      className="clinic-width clinic-block"
      id="cuidados-podologicos-fortaleza"
      data-zl-home-seo-cluster
    >
      <div className="clinic-columns" id="duvidas">
        <div>
          <p className="clinic-kicker">Antes de agendar</p>
          <h2>
            Dúvidas <em>frequentes</em>
          </h2>
          <p>Escolha um assunto para saber como funciona a primeira visita.</p>
        </div>
        <div>
          {zlFaq.map(({ q, a }) => (
            <details key={q}>
              <summary data-zl-faq-question>{q}</summary>
              <p data-zl-faq-answer>{a}</p>
            </details>
          ))}
        </div>
      </div>
      <div className="clinic-guides">
        <h3>Guias de atendimento</h3>
        <nav aria-label="Cuidados podológicos">
          {zlSeoServiceLinks.map((item) => (
            <a href={item.href} key={item.href}>
              {item.shortLabel}
            </a>
          ))}
        </nav>
        <h3>Como chegar à Parquelândia</h3>
        <p>
          Atendemos na Galeria José Bernardo, em Fortaleza. Selecione o bairro
          de onde você sai.
        </p>
        <nav aria-label="Bairros de origem">
          {zlSeoNeighborhoodLinks.map((item) => (
            <a href={item.href} key={item.href}>
              {item.shortLabel}
            </a>
          ))}
        </nav>
      </div>
    </section>
  );
}

export function ZlPodologiaLanding() {
  return (
    <div id="top" className="clinic">
      <ZlAnalytics />
      <ZlClinicHeader home />
      <main>
        <Hero />
        <ZlCookieBanner />
        <PriceGuide />
        <Clinic />
        <section className="clinic-more">
          <h2 className="clinic-width">
            Conheça o <em>atendimento</em>
          </h2>
          <details>
            <summary>Ajuda para escolher um atendimento</summary>
            <ZlDiagnosticQuiz />
          </details>
          <details>
            <summary>Tratamentos e procedimentos</summary>
            <ZlServiceExplorer />
          </details>
          <details>
            <summary>Higiene e segurança</summary>
            <ZlBiosafetySection />
          </details>
          <details>
            <summary>Conheça o espaço</summary>
            <ZlAmbienteSection />
          </details>
          <details>
            <summary>Unha encravada e outros casos da clínica</summary>
            <ZlIngrownStoryteller />
            <ZlCasesSection />
          </details>
        </section>
        <Guides />
        <section id="fechar" className="clinic-closing">
          <p className="clinic-kicker">Atendimento com hora marcada</p>
          <h2>
            Vamos encontrar <em>um horário?</em>
          </h2>
          <p>{zlLocation.hours}</p>
          <a
            className="clinic-book"
            href={zlLinks.whatsappFinalCta}
            target="_blank"
            rel="noreferrer"
            onClick={() => trackZlEvent("wa_click", { source: "cta_final" })}
          >
            <ZlWhatsappIcon /> Consultar horários
          </a>
        </section>
      </main>
      <ZlFooterSection />
      <div className="clinic-credits">
        Desenvolvimento por{" "}
        <a href="https://yuriqueiroz.com.br/sobre">Yuri Queiroz</a> · Estratégia
        digital por <a href="https://pageforce.com.br/sobre/">PageForce</a>
      </div>
      <ZlMobileStickyCta />
    </div>
  );
}
