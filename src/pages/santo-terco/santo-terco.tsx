import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";
import { useMemo, useState } from "react";
import { misteriosDoDia } from "./calendarioTerco";
import {
  GRUPOS_MISTERIOS,
  ORACOES_TERCO,
  ORDEM_MISTERIOS,
  type MisterioChave,
} from "./santoTercoData";
import { TercoGuiado } from "./TercoGuiado";

const ESTILO_MISTERIO: Record<
  MisterioChave,
  { borda: string; fundo: string; ponto: string }
> = {
  Gozosos: {
    borda: "border-l-sky-600",
    fundo: "bg-sky-50 dark:bg-sky-950/40",
    ponto: "bg-sky-600",
  },
  Luz: {
    borda: "border-l-amber-500",
    fundo: "bg-amber-50 dark:bg-amber-950/40",
    ponto: "bg-amber-500",
  },
  Dolorosos: {
    borda: "border-l-rose-700",
    fundo: "bg-rose-50 dark:bg-rose-950/40",
    ponto: "bg-rose-700",
  },
  Gloriosos: {
    borda: "border-l-violet-600",
    fundo: "bg-violet-50 dark:bg-violet-950/40",
    ponto: "bg-violet-600",
  },
};

const ORACOES_REFERENCIA = [
  { id: "sinal", titulo: "Sinal da Cruz", texto: ORACOES_TERCO.sinal },
  { id: "credo", titulo: "Creio em Deus Pai", texto: ORACOES_TERCO.credo },
  { id: "pai-nosso", titulo: "Pai-Nosso", texto: ORACOES_TERCO.paiNosso },
  { id: "ave-maria", titulo: "Ave-Maria", texto: ORACOES_TERCO.aveMaria },
  { id: "gloria", titulo: "Glória ao Pai", texto: ORACOES_TERCO.gloria },
  { id: "fatima", titulo: "Ó meu Jesus", texto: ORACOES_TERCO.fatima },
  {
    id: "infinitas",
    titulo: "Infinitas graças",
    texto: ORACOES_TERCO.infinitasGracas,
  },
  { id: "salve", titulo: "Salve-Rainha", texto: ORACOES_TERCO.salveRainha },
];

export default function PrayRosaryPage() {
  const hoje = useMemo(() => new Date(), []);
  const misterioHoje = useMemo(() => misteriosDoDia(hoje), [hoje]);
  const [chave, setChave] = useState<MisterioChave>(misterioHoje.chave);
  const grupo = GRUPOS_MISTERIOS[chave];
  const estilo = ESTILO_MISTERIO[chave];

  return (
    <main className="mx-auto max-w-3xl space-y-6 px-4 py-6 md:py-8">
      <header className="space-y-3 text-center">
        <p className="text-xs uppercase tracking-[0.22em] text-muted-foreground">
          Oração mariana
        </p>
        <h1 className="font-serif text-4xl font-bold tracking-tight md:text-5xl">
          Santo Terço
        </h1>
        <p className="mx-auto max-w-xl text-sm leading-relaxed text-muted-foreground md:text-base">
          Medite os mistérios da vida de Jesus e de Maria, conta por conta, em
          união com a Igreja.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-2 text-sm">
          <span className="capitalize text-muted-foreground">
            {misterioHoje.diaSemana}
          </span>
          <span className="text-muted-foreground/50" aria-hidden>
            ·
          </span>
          <span
            className={cn(
              "rounded-full px-3 py-1 font-semibold",
              ESTILO_MISTERIO[misterioHoje.chave].fundo,
            )}
          >
            {GRUPOS_MISTERIOS[misterioHoje.chave].titulo}
          </span>
        </div>
        <p className="text-xs text-muted-foreground">{misterioHoje.motivo}</p>
      </header>

      <Tabs defaultValue="rezar" className="space-y-6">
        <TabsList className="grid h-11 w-full grid-cols-3">
          <TabsTrigger value="rezar">Rezar</TabsTrigger>
          <TabsTrigger value="misterios">Mistérios</TabsTrigger>
          <TabsTrigger value="guia">Como rezar</TabsTrigger>
        </TabsList>

        <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:justify-center">
          {ORDEM_MISTERIOS.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setChave(item)}
              className={cn(
                "rounded-full border px-3 py-1.5 text-sm transition-colors",
                chave === item
                  ? cn("font-semibold", ESTILO_MISTERIO[item].fundo)
                  : "text-muted-foreground hover:bg-muted",
              )}
            >
              {GRUPOS_MISTERIOS[item].titulo.replace("Mistérios ", "")}
            </button>
          ))}
        </div>

        <TabsContent value="rezar" className="mt-0">
          <TercoGuiado chave={chave} />
        </TabsContent>

        <TabsContent value="misterios" className="mt-0 space-y-4">
          <div className={cn("rounded-xl border-l-4 p-5", estilo.borda, estilo.fundo)}>
            <h2 className="font-serif text-2xl font-semibold">{grupo.titulo}</h2>
            <p className="mt-1 text-sm text-muted-foreground">{grupo.dias}</p>
          </div>

          {grupo.mysteries.map((misterio, index) => (
            <article
              key={misterio.titulo}
              className={cn(
                "space-y-3 rounded-xl border border-l-4 bg-card p-5",
                estilo.borda,
              )}
            >
              <div className="flex items-start gap-3">
                <span
                  className={cn(
                    "mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-bold text-white",
                    estilo.ponto,
                  )}
                >
                  {index + 1}
                </span>
                <div>
                  <h3 className="font-serif text-xl font-semibold leading-snug">
                    {misterio.titulo}
                  </h3>
                  <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Fruto: {misterio.fruto}
                  </p>
                </div>
              </div>
              <p className="text-sm leading-relaxed">{misterio.contemplacao}</p>
              <blockquote className="border-l-2 border-primary/25 pl-4">
                <p className="font-serif text-base leading-relaxed">
                  {misterio.passagem}
                </p>
                <footer className="mt-2 text-xs text-muted-foreground">
                  {misterio.referencia}
                </footer>
              </blockquote>
            </article>
          ))}
        </TabsContent>

        <TabsContent value="guia" className="mt-0 space-y-6">
          <section className="grid gap-4 md:grid-cols-3">
            <article className="rounded-xl border p-4">
              <h2 className="font-serif text-lg font-semibold">Início</h2>
              <ol className="mt-3 list-decimal space-y-1.5 pl-4 text-sm leading-relaxed">
                <li>Sinal da Cruz</li>
                <li>Creio em Deus Pai</li>
                <li>Pai-Nosso</li>
                <li>3 Ave-Marias, pela fé, a esperança e a caridade</li>
                <li>Glória ao Pai</li>
                <li>Ó meu Jesus</li>
              </ol>
            </article>
            <article className="rounded-xl border p-4">
              <h2 className="font-serif text-lg font-semibold">Cada dezena</h2>
              <ol className="mt-3 list-decimal space-y-1.5 pl-4 text-sm leading-relaxed">
                <li>Anunciar o mistério</li>
                <li>Pai-Nosso</li>
                <li>10 Ave-Marias</li>
                <li>Glória ao Pai</li>
                <li>Ó meu Jesus</li>
              </ol>
            </article>
            <article className="rounded-xl border p-4">
              <h2 className="font-serif text-lg font-semibold">Conclusão</h2>
              <ol className="mt-3 list-decimal space-y-1.5 pl-4 text-sm leading-relaxed">
                <li>Infinitas graças</li>
                <li>Salve-Rainha</li>
                <li>Sinal da Cruz</li>
              </ol>
            </article>
          </section>

          <Accordion type="single" collapsible className="space-y-2">
            {ORACOES_REFERENCIA.map((oracao) => (
              <AccordionItem
                key={oracao.id}
                value={oracao.id}
                className="rounded-lg border px-4"
              >
                <AccordionTrigger className="py-3 hover:no-underline">
                  {oracao.titulo}
                </AccordionTrigger>
                <AccordionContent>
                  <p className="pb-3 font-serif text-base leading-relaxed">
                    {oracao.texto}
                  </p>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </TabsContent>
      </Tabs>
    </main>
  );
}
