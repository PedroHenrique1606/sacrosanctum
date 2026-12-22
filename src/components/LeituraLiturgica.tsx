import type { Leitura } from "@/interfaces/liturgiaTypes";
import {
  destacarVersiculos,
  isNarrativaDramatica,
  parseLeituraTexto,
  parseReferenciaLiturgica,
} from "@/lib/parseLeituraTexto";
import { cn } from "@/lib/utils";

type DialogoLiturgico = {
  abertura?: string;
  proclamacao: string;
  resposta: string;
};

type LeituraLiturgicaProps = {
  secao: string;
  leitura: Leitura;
  fontSizeClass?: string;
  opcaoLabel?: string;
  dialogo: DialogoLiturgico;
};

function TituloComCruz({ texto }: { texto: string }) {
  return (
    <>
      {texto.split(/(✠)/g).map((parte, index) =>
        parte === "✠" ? (
          <span key={index} className="text-red-600 dark:text-red-400 font-bold">
            {parte}
          </span>
        ) : (
          <span key={index}>{parte}</span>
        ),
      )}
    </>
  );
}

export function LeituraLiturgica({
  secao,
  leitura,
  fontSizeClass,
  opcaoLabel,
  dialogo,
}: LeituraLiturgicaProps) {
  const { citacao } = parseReferenciaLiturgica(leitura.referencia);
  const dramatica = isNarrativaDramatica(leitura.texto);
  const parseada = parseLeituraTexto(leitura.texto, leitura.referencia);

  return (
    <article className={cn("font-serif", fontSizeClass)}>
      {opcaoLabel && (
        <div className="mb-4 flex justify-center">
          <span className="rounded bg-primary px-2 py-1 text-xs font-bold text-primary-foreground">
            {opcaoLabel}
          </span>
        </div>
      )}

      <header className="mb-8 space-y-3 text-center">
        <h2 className="text-xl font-bold uppercase tracking-[0.18em] text-red-700 dark:text-red-400">
          {secao}
        </h2>
        <p className="text-[0.95em] leading-relaxed text-foreground/90">
          <TituloComCruz texto={leitura.titulo} />{" "}
          <span className="font-semibold text-red-700 dark:text-red-400">
            {citacao}
          </span>
        </p>
      </header>

      {dialogo.abertura && (
        <p className="mb-6 text-center italic text-muted-foreground">
          — {dialogo.abertura}
        </p>
      )}

      {dramatica ? (
        <div className="space-y-1 leading-[1.85] whitespace-pre-line">
          {leitura.texto.split("\n").map((linha, index) => {
            const trimmed = linha.trim();
            if (!trimmed) return null;

            const falaMatch = trimmed.match(
              /^(Narrador(?:\s+\d+)?|Leitor(?:\s+\d+)?|Todos):\s*(.*)$/i,
            );
            const textoLinha = falaMatch ? falaMatch[2] : trimmed;
            const isCristo = /^(✠|†)/.test(trimmed);

            return (
              <p
                key={index}
                className={cn(
                  falaMatch && !textoLinha
                    ? "mt-3 text-sm font-semibold uppercase tracking-wide text-muted-foreground"
                    : "text-justify",
                  isCristo && "italic",
                )}
              >
                {falaMatch && (
                  <span className="mr-2 text-sm font-semibold uppercase tracking-wide text-muted-foreground">
                    {falaMatch[1]}:
                  </span>
                )}
                {destacarVersiculos(textoLinha).map((parte, parteIndex) =>
                  parte.tipo === "verso" ? (
                    <sup
                      key={parteIndex}
                      className="mr-1 font-sans text-[0.7em] font-semibold text-red-700 dark:text-red-400"
                    >
                      {parte.valor}
                    </sup>
                  ) : (
                    <span key={parteIndex}>{parte.valor}</span>
                  ),
                )}
              </p>
            );
          })}
        </div>
      ) : (
        <div className="space-y-3 leading-[1.85]">
          {parseada.versos.length === 0 ? (
            <p className="text-justify">{parseada.textoCorrido}</p>
          ) : (
            <>
              {parseada.intro && (
                <p className="pl-8 text-justify">{parseada.intro}</p>
              )}
              {parseada.versos.map((verso, index) => (
                <p
                  key={`${verso.numero}-${index}`}
                  className="relative pl-8 text-justify"
                >
                  <span className="absolute left-0 top-[0.35em] w-6 text-right font-sans text-[0.72em] font-semibold leading-none text-red-700 dark:text-red-400">
                    {verso.numero}
                  </span>
                  {verso.texto}
                </p>
              ))}
            </>
          )}
        </div>
      )}

      <footer className="mt-8 space-y-1">
        <p className="font-semibold">— {dialogo.proclamacao}</p>
        <p className="text-muted-foreground">— {dialogo.resposta}</p>
      </footer>
    </article>
  );
}
