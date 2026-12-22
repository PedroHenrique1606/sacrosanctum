import type { Leitura, Salmo } from "@/interfaces/liturgiaTypes";
import {
  destacarVersiculos,
  isNarrativaDramatica,
  parseLeituraTexto,
} from "@/lib/parseLeituraTexto";
import { normalizeLiturgicalCross } from "@/lib/liturgicalSymbols";

export function splitParagraphs(text: string): string[] {
  return text
    .split("\n")
    .map((line) => formatLiturgicalText(line.trim()))
    .filter(Boolean);
}

export function formatReadingIntro(leitura: Leitura): string {
  return formatLiturgicalText(leitura.titulo);
}

export function formatReadingBody(text: string, referencia = ""): string[] {
  if (isNarrativaDramatica(text)) {
    return splitParagraphs(text).map((linha) =>
      destacarVersiculos(linha)
        .map((parte) =>
          parte.tipo === "verso" ? `${parte.valor} ` : parte.valor,
        )
        .join("")
        .replace(/\s+/g, " ")
        .trim(),
    );
  }

  const parseada = parseLeituraTexto(text, referencia);
  const lines: string[] = [];

  if (parseada.intro) {
    lines.push(formatLiturgicalText(parseada.intro));
  }

  for (const verso of parseada.versos) {
    lines.push(formatLiturgicalText(`${verso.numero} ${verso.texto}`));
  }

  if (lines.length === 0) {
    lines.push(formatLiturgicalText(parseada.textoCorrido));
  }

  return lines;
}

export function formatSalmoLines(salmo: Salmo): string[] {
  const refrao = formatLiturgicalText(salmo.refrao);
  const lines: string[] = [`R. ${refrao}`];

  for (const verso of splitParagraphs(salmo.texto)) {
    lines.push(formatLiturgicalText(verso));
    lines.push(`R. ${refrao}`);
  }

  return lines;
}

export function formatEvangelhoTitulo(titulo: string): string {
  return normalizeLiturgicalCross(titulo);
}

export function formatLiturgicalText(text: string): string {
  return normalizeLiturgicalCross(text);
}

export function sanitizeFileName(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-zA-Z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .toLowerCase();
}
