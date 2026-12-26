import { NextResponse } from "next/server";
import {
  isZlWhatsappSource,
  ZL_WHATSAPP_NUMBER,
  type ZlWhatsappSource,
} from "@/components/zl-podologia/zlPodologiaContent";

const DEFAULT_MESSAGE =
  "Olá, quero agendar um horário na ZL Podologia em Fortaleza.";

function readCleanText(url: URL) {
  const rawText = url.searchParams.get("text")?.trim();

  if (!rawText) {
    return DEFAULT_MESSAGE;
  }

  // WhatsApp accepts long text, but this endpoint should only carry a
  // concise patient-facing opening message, never internal attribution.
  return rawText.slice(0, 500);
}

function readSource(url: URL): ZlWhatsappSource {
  const source = url.searchParams.get("source");
  return isZlWhatsappSource(source) ? source : "cta_final";
}

export async function GET(request: Request) {
  const url = new URL(request.url);
  const source = readSource(url);
  const text = readCleanText(url);

  const destination = new URL("https://api.whatsapp.com/send");
  destination.searchParams.set("phone", ZL_WHATSAPP_NUMBER);
  destination.searchParams.set("text", text);

  const response = NextResponse.redirect(destination.toString(), 307);
  response.headers.set("Cache-Control", "no-store");
  response.headers.set("Referrer-Policy", "no-referrer");
  response.headers.set("X-ZL-Source", source);
  // Endpoint de atribuicao interna: nunca deve aparecer no indice organico.
  // `noindex` via cabecalho HTTP (robots.txt nao suporta noindex e o
  // disallow sozinho nao impede indexacao de URL linkada).
  response.headers.set("X-Robots-Tag", "noindex, nofollow");
  return response;
}
