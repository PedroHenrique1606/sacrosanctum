import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { ChevronLeft, ChevronRight, RotateCcw } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { montarPassosTerco } from "./montarPassosTerco";
import {
  GRUPOS_MISTERIOS,
  type MisterioChave,
} from "./santoTercoData";

const STORAGE_KEY = "sacrosanctum-terco-progresso";

type ProgressoSalvo = {
  chave: MisterioChave;
  passo: number;
};

function lerProgresso(chave: MisterioChave): number {
  try {
    const bruto = sessionStorage.getItem(STORAGE_KEY);
    if (!bruto) return 0;
    const salvo = JSON.parse(bruto) as ProgressoSalvo;
    if (salvo.chave !== chave) return 0;
    return Number.isInteger(salvo.passo) ? salvo.passo : 0;
  } catch {
    return 0;
  }
}

function salvarProgresso(chave: MisterioChave, passo: number) {
  const salvo: ProgressoSalvo = { chave, passo };
  sessionStorage.setItem(STORAGE_KEY, JSON.stringify(salvo));
}

type TercoGuiadoProps = {
  chave: MisterioChave;
};

export function TercoGuiado({ chave }: TercoGuiadoProps) {
  const grupo = GRUPOS_MISTERIOS[chave];
  const passos = useMemo(() => montarPassosTerco(chave), [chave]);
  const [passoAtual, setPassoAtual] = useState(() => lerProgresso(chave));

  useEffect(() => {
    setPassoAtual(lerProgresso(chave));
  }, [chave]);

  useEffect(() => {
    salvarProgresso(chave, passoAtual);
  }, [chave, passoAtual]);

  const passo = passos[Math.min(passoAtual, passos.length - 1)];
  const misterio =
    passo.misterioIndex !== undefined
      ? grupo.mysteries[passo.misterioIndex]
      : null;
  const concluido = passoAtual >= passos.length - 1;
  const progresso = ((passoAtual + 1) / passos.length) * 100;

  const avancar = (delta: number) => {
    setPassoAtual((atual) =>
      Math.max(0, Math.min(passos.length - 1, atual + delta)),
    );
  };

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight" || event.key === " ") {
        event.preventDefault();
        setPassoAtual((atual) => Math.min(passos.length - 1, atual + 1));
      }
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        setPassoAtual((atual) => Math.max(0, atual - 1));
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [passos.length]);

  return (
    <section className="space-y-5 pb-4" aria-label="Terço guiado">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
            {passo.secao === "inicio"
              ? "Início"
              : passo.secao === "conclusao"
                ? "Conclusão"
                : `Dezena ${String((passo.misterioIndex ?? 0) + 1)} de 5`}
          </p>
          <h2 className="font-serif text-2xl font-semibold tracking-tight">
            {grupo.titulo}
          </h2>
        </div>
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => setPassoAtual(0)}
        >
          <RotateCcw />
          Recomeçar
        </Button>
      </div>

      <div className="h-1.5 overflow-hidden rounded-full bg-muted">
        <div
          className="h-full rounded-full bg-primary transition-all"
          style={{ width: `${progresso}%` }}
        />
      </div>

      <div className="flex justify-center gap-2" aria-hidden>
        {grupo.mysteries.map((item, index) => {
          const ativo = passo.misterioIndex === index;
          const feito =
            passo.secao === "conclusao" ||
            (passo.misterioIndex !== undefined && passo.misterioIndex > index);
          return (
            <span
              key={item.titulo}
              className={cn(
                "h-2.5 w-2.5 rounded-full border",
                ativo && "scale-125 border-primary bg-primary",
                feito && !ativo && "border-primary/50 bg-primary/50",
                !ativo && !feito && "border-border bg-muted",
              )}
            />
          );
        })}
      </div>

      {misterio && (
        <article className="rounded-xl border bg-card p-5 space-y-3">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            {`${(passo.misterioIndex ?? 0) + 1}º mistério · Fruto: ${misterio.fruto}`}
          </p>
          <h3 className="font-serif text-xl font-semibold leading-snug">
            {misterio.titulo}
          </h3>
          <p className="text-sm leading-relaxed text-muted-foreground">
            {misterio.contemplacao}
          </p>
          <blockquote className="border-l-2 border-primary/30 pl-4">
            <p className="font-serif text-base leading-relaxed">
              {misterio.passagem}
            </p>
            <footer className="mt-2 text-xs text-muted-foreground">
              {misterio.referencia}
            </footer>
          </blockquote>
        </article>
      )}

      <article
        className="rounded-xl border bg-muted/30 p-5 md:p-7 space-y-4"
        aria-live="polite"
      >
        <div className="flex items-center justify-between gap-3">
          <h3 className="font-serif text-2xl font-semibold">{passo.titulo}</h3>
          {passo.aveAtual && passo.aveTotal && (
            <span className="rounded-full bg-background px-3 py-1 text-sm font-medium">
              {passo.aveAtual} / {passo.aveTotal}
            </span>
          )}
        </div>
        {passo.detalhe && passo.secao !== "dezena" && (
          <p className="text-sm text-muted-foreground">{passo.detalhe}</p>
        )}
        <p className="font-serif text-lg md:text-xl leading-relaxed">
          {passo.texto}
        </p>
        {passo.aveTotal === 10 && (
          <div className="flex flex-wrap gap-2 pt-1" aria-hidden>
            {Array.from({ length: 10 }, (_, index) => (
              <span
                key={index}
                className={cn(
                  "h-3 w-3 rounded-full border",
                  index < (passo.aveAtual ?? 0)
                    ? "border-primary bg-primary"
                    : "border-border bg-background",
                )}
              />
            ))}
          </div>
        )}
      </article>

      <div className="flex gap-3 rounded-xl border bg-background p-3">
        <Button
          type="button"
          variant="outline"
          className="flex-1"
          onClick={() => avancar(-1)}
          disabled={passoAtual === 0}
        >
          <ChevronLeft />
          Anterior
        </Button>
        <Button
          type="button"
          className="flex-1"
          onClick={() => avancar(1)}
          disabled={concluido}
        >
          {concluido ? "Terço concluído" : "Próxima"}
          {!concluido && <ChevronRight />}
        </Button>
      </div>

      <p className="text-center text-xs text-muted-foreground">
        Use as setas do teclado ou a barra de espaço para avançar na oração.
      </p>
    </section>
  );
}
