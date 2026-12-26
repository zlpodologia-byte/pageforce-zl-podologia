import type {
  ZlSeoLandingPageDefinition,
  ZlSeoStep,
} from "@/components/zl-podologia/zlSeoLandingTypes";

import { zlLocation } from "./zlPodologiaContent";

const LOCATION =
  "O atendimento ocorre na clínica da Parquelândia, na Av. Bezerra de Menezes, 2203, sala 5, Galeria José Bernardo.";
const HERO_IMAGE =
  "/zl-podologia/social/edited-pro/ambiente/sala-wide-institucional-pro.jpg";
const PROOF_IMAGE =
  "/zl-podologia/social/edited-pro/marca/fachada-clinica-sem-grade-2026-04-28.jpg";

export type NeighborhoodPageInput = Pick<
  ZlSeoLandingPageDefinition,
  | "path"
  | "h1"
  | "title"
  | "description"
  | "ctaSource"
  | "intro"
  | "primaryChecklist"
  | "secondaryChecklist"
  | "faqs"
> & {
  neighborhoodName: string;
  sourceAngle: string;
};

export function makeNeighborhoodPage(
  input: NeighborhoodPageInput,
): ZlSeoLandingPageDefinition {
  const steps: readonly ZlSeoStep[] = [
    {
      title: "Você descreve a queixa",
      body: `Antes de sair de ${input.neighborhoodName}, conte à equipe o que você procura e consulte os horários pelo WhatsApp.`,
    },
    {
      title: "A ZL orienta o melhor cuidado",
      body: "A clínica informa se faz sentido agendar, enviar foto, procurar médico primeiro ou escolher outro serviço.",
    },
    {
      title: "Atendimento na Parquelândia",
      body: "Abra a rota para a Galeria José Bernardo e procure a sala 5. Confirme o horário antes de sair.",
    },
  ];

  return {
    ...input,
    routeHref: `https://www.google.com/maps/dir/?${new URLSearchParams({
      api: "1",
      origin: `${input.neighborhoodName}, Fortaleza, CE`,
      destination: `${zlLocation.latitude},${zlLocation.longitude}`,
    })}`,
    eyebrow: "Unidade na Parquelândia",
    ctaLabel: "Perguntar pelo WhatsApp",
    ctaMessage: `Oi, moro ou circulo por ${input.neighborhoodName} e quero atendimento na ZL Podologia.`,
    heroImage: HERO_IMAGE,
    heroSize: { width: 1536, height: 2048 },
    heroAlt: "Sala de atendimento da ZL Podologia na Parquelândia em Fortaleza",
    locationNote: LOCATION,
    prices: [
      { label: "Local", value: "Parquelândia" },
      { label: "Agendamento", value: "WhatsApp" },
    ],
    steps,
    proof: {
      eyebrow: "Como chegar",
      title: "Procure a sala 5 na Galeria José Bernardo",
      body: `A entrada da galeria fica na Av. Bezerra de Menezes, 2203. Para planejar a saída de ${input.neighborhoodName}, consulte a rota no mapa e confirme seu horário com a equipe.`,
      image: PROOF_IMAGE,
      imageAlt: "Fachada da ZL Podologia em Fortaleza",
    },
    relatedLinks: [
      {
        href: "/",
        label: "ZL Podologia",
        description: "Confirme endereço, horários e canal oficial de agendamento.",
      },
      {
        href: "/unha-encravada-fortaleza",
        label: "Unha encravada",
        description: "Veja sinais, cuidados seguros e quando procurar avaliação.",
      },
      {
        href: "/podoprofilaxia-fortaleza",
        label: "Podoprofilaxia",
        description: "Conheça o cuidado técnico de unhas, pele e calosidades.",
      },
    ],
    schema: {
      serviceName: input.h1,
      serviceType: "Podologia clínica",
      offers: [{ name: "Atendimento podológico com hora marcada" }],
    },
  };
}
