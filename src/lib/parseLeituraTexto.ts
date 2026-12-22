export type VersoLeitura = {
  numero: string;
  texto: string;
};

export type LeituraParseada = {
  intro: string;
  versos: VersoLeitura[];
  textoCorrido: string;
};

const VERSE_PATTERN =
  /(?<=^|[\s“"«(\[—])(\d{1,3})(?=[A-Za-zÀ-ÖØ-öø-ÿ“"«])/gu;

export function isNarrativaDramatica(texto: string): boolean {
  return /Narrador|Leitor\s+\d|Todos:/.test(texto);
}

export function parseReferenciaLiturgica(referencia: string): {
  livro: string | null;
  citacao: string;
} {
  const trimmed = referencia.trim();
  const match = trimmed.match(
    /^((?:\d+\s*)?[A-Za-zÀ-ÖØ-öø-ÿ.]+)\s+(.+)$/u,
  );

  if (!match) {
    return { livro: null, citacao: trimmed };
  }

  return { livro: match[1], citacao: match[2] };
}

function aplicarSufixoDeVersiculo(
  versos: VersoLeitura[],
  referencia: string,
): VersoLeitura[] {
  const sufixos = [...referencia.matchAll(/(\d+)([a-c])\b/gi)];
  if (sufixos.length === 0) return versos;

  return versos.map((verso) => {
    const sufixo = sufixos.find((item) => item[1] === verso.numero);
    if (!sufixo) return verso;

    const letra = sufixo[2].toLowerCase();
    const proxima = verso.texto[1] ?? "";

    if (
      verso.texto.startsWith(letra) &&
      /[A-Za-zÀ-ÖØ-öø-ÿ]/.test(proxima)
    ) {
      return {
        numero: `${verso.numero}${letra}`,
        texto: verso.texto.slice(1).trim(),
      };
    }

    return verso;
  });
}

export function parseLeituraTexto(
  texto: string,
  referencia = "",
): LeituraParseada {
  const textoCorrido = texto.replace(/\s+/g, " ").trim();
  const matches = [...textoCorrido.matchAll(VERSE_PATTERN)];

  if (matches.length === 0) {
    return { intro: textoCorrido, versos: [], textoCorrido };
  }

  const primeiro = matches[0];
  const intro = textoCorrido.slice(0, primeiro.index).trim();

  const versos = matches.map((match, index) => {
    const numero = match[1];
    const inicio = (match.index ?? 0) + numero.length;
    const fim =
      index + 1 < matches.length
        ? (matches[index + 1].index ?? textoCorrido.length)
        : textoCorrido.length;

    return {
      numero,
      texto: textoCorrido.slice(inicio, fim).trim(),
    };
  });

  return {
    intro,
    versos: aplicarSufixoDeVersiculo(versos, referencia),
    textoCorrido,
  };
}

export function destacarVersiculos(texto: string): Array<
  | { tipo: "texto"; valor: string }
  | { tipo: "verso"; valor: string }
> {
  const partes: Array<
    | { tipo: "texto"; valor: string }
    | { tipo: "verso"; valor: string }
  > = [];
  let cursor = 0;

  for (const match of texto.matchAll(VERSE_PATTERN)) {
    const numero = match[1];
    const inicio = match.index ?? 0;

    if (inicio > cursor) {
      partes.push({ tipo: "texto", valor: texto.slice(cursor, inicio) });
    }

    partes.push({ tipo: "verso", valor: numero });
    cursor = inicio + numero.length;
  }

  if (cursor < texto.length) {
    partes.push({ tipo: "texto", valor: texto.slice(cursor) });
  }

  return partes;
}
