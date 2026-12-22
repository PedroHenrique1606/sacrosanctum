import backgroundImage from "@/assets/pope-leone-sacada.png";
import portraitImage from "@/assets/pope-leone.png";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { ExternalLink } from "lucide-react";
import {
  DOCUMENTOS,
  FATOS_PONTIFICE,
  LINHA_DO_TEMPO,
  ORACAO_PELO_PAPA,
  PALAVRAS,
} from "./pontifexData";

export default function PontificePage() {
  return (
    <main className="bg-background text-foreground">
      <section className="bg-[#1a0b0b] text-white">
        <div className="grid md:grid-cols-2 md:items-stretch">
          <div className="order-2 flex flex-col justify-center px-4 py-10 md:order-1 md:items-end md:px-10 md:py-16">
            <div className="w-full max-w-md">
              <p className="text-xs uppercase tracking-[0.22em] text-white/70">
                Bispo de Roma · 267º Papa
              </p>
              <h1 className="mt-3 font-serif text-5xl font-bold tracking-tight md:text-6xl">
                Papa Leão XIV
              </h1>
              <p className="mt-2 font-serif text-xl italic text-white/90 md:text-2xl">
                Leo XIV
              </p>
              <p className="mt-5 text-base leading-relaxed text-white/80 md:text-lg">
                Robert Francis Prevost, primeiro Papa nascido nos Estados Unidos e
                primeiro agostiniano na cátedra de Pedro.
              </p>
            </div>
          </div>
          <img
            src={backgroundImage}
            alt="Papa Leão XIV acenando da sacada da Basílica de São Pedro"
            className="order-1 h-72 w-full object-cover object-[42%_14%] sm:h-96 md:order-2 md:h-full md:min-h-[32rem]"
          />
        </div>
      </section>

      <section className="border-b bg-muted/40">
        <div className="mx-auto grid max-w-4xl grid-cols-2 gap-px bg-border md:grid-cols-4">
          {FATOS_PONTIFICE.map((fato) => (
            <div key={fato.rotulo} className="bg-background px-4 py-5 md:px-5">
              <p className="text-xs uppercase tracking-[0.16em] text-muted-foreground">
                {fato.rotulo}
              </p>
              <p className="mt-2 font-serif text-lg font-semibold leading-snug md:text-xl">
                {fato.valor}
              </p>
              <p className="mt-1 text-sm text-muted-foreground">{fato.detalhe}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="mx-auto max-w-4xl space-y-16 px-4 py-12 md:py-16">
        <section className="space-y-6">
          <header className="space-y-2">
            <p className="text-xs uppercase tracking-[0.22em] text-muted-foreground">
              Biografia
            </p>
            <h2 className="font-serif text-3xl font-bold tracking-tight">
              Sobre o Santo Padre
            </h2>
          </header>

          <div className="grid items-start gap-8 md:grid-cols-[200px_1fr]">
            <figure className="mx-auto w-44 md:mx-0 md:w-full">
              <img
                src={portraitImage}
                alt="Retrato oficial do Papa Leão XIV"
                className="aspect-[3/4] w-full rounded-xl object-cover object-top shadow-sm"
              />
            </figure>

            <div className="space-y-4 font-serif text-lg leading-relaxed">
              <p>
                Papa Leão XIV nasceu{" "}
                <strong>Robert Francis Prevost</strong> em 14 de setembro de
                1955, em Chicago. Foi eleito em{" "}
                <strong>8 de maio de 2025</strong> e, no dia 18, iniciou
                solenemente o ministério petrino. É o primeiro Papa proveniente
                dos Estados Unidos e o primeiro pertencente à Ordem de Santo
                Agostinho.
              </p>
              <p>
                Agostiniano, missionário e bispo no Peru por longos anos,
                recebeu a cidadania peruana em 2015. Foi prior-geral da Ordem,
                bispo de Chiclayo e, a partir de 2023, prefeito do Dicastério
                para os Bispos. Fala inglês, espanhol, português, francês e
                italiano.
              </p>
              <p>
                Escolheu o nome Leão XIV porque, como explicou aos cardeais, o
                Papa Leão XIII enfrentou a questão social da primeira revolução
                industrial com a encíclica <em>Rerum novarum</em>. Hoje, a
                Igreja oferece a doutrina social diante de outra revolução,
                marcada pela inteligência artificial, pela dignidade humana,
                pela justiça e pelo trabalho.
              </p>
            </div>
          </div>
        </section>

        <section className="space-y-6">
          <header className="space-y-2">
            <p className="text-xs uppercase tracking-[0.22em] text-muted-foreground">
              Santo Agostinho
            </p>
            <h2 className="font-serif text-3xl font-bold tracking-tight">
              Lema e brasão
            </h2>
          </header>

          <Card>
            <CardContent className="space-y-4 px-6">
              <p className="font-serif text-3xl font-semibold italic">
                In Illo uno unum
              </p>
              <p className="font-serif text-lg leading-relaxed">
                O lema vem da Exposição de Santo Agostinho sobre o Salmo 127:
                embora os cristãos sejam muitos, no único Cristo são uma só
                coisa. O próprio Leão XIV recordou que a unidade e a comunhão
                fazem parte do carisma agostiniano e do seu modo de servir a
                Igreja.
              </p>
              <Separator />
              <p className="leading-relaxed text-muted-foreground">
                O brasão conserva os traços escolhidos na ordenação episcopal:
                no alto, a flor-de-lis sobre fundo azul; embaixo, o livro
                fechado e o coração transpassado pela flecha, sinal da Ordem de
                Santo Agostinho e das palavras “Feriste meu coração com a tua
                Palavra”.
              </p>
            </CardContent>
          </Card>
        </section>

        <section className="space-y-6">
          <header className="space-y-2">
            <p className="text-xs uppercase tracking-[0.22em] text-muted-foreground">
              Vocação e serviço
            </p>
            <h2 className="font-serif text-3xl font-bold tracking-tight">
              Caminho até o pontificado
            </h2>
          </header>

          <ol className="space-y-0 border-l border-border pl-6">
            {LINHA_DO_TEMPO.map((passo) => (
              <li key={passo.ano} className="relative pb-8 last:pb-0">
                <span
                  className="absolute -left-[1.91rem] top-1.5 size-3 rounded-full border-2 border-background bg-primary"
                  aria-hidden
                />
                <p className="text-sm font-semibold tracking-wide text-muted-foreground">
                  {passo.ano}
                </p>
                <h3 className="mt-1 font-serif text-xl font-semibold">
                  {passo.titulo}
                </h3>
                <p className="mt-1 leading-relaxed text-muted-foreground">
                  {passo.texto}
                </p>
              </li>
            ))}
          </ol>
        </section>

        <section className="space-y-6">
          <header className="space-y-2">
            <p className="text-xs uppercase tracking-[0.22em] text-muted-foreground">
              Magistério
            </p>
            <h2 className="font-serif text-3xl font-bold tracking-tight">
              Documentos do pontificado
            </h2>
          </header>

          <div className="grid gap-4 md:grid-cols-2">
            {DOCUMENTOS.map((documento) => (
              <Card key={documento.titulo} className="h-full">
                <CardContent className="flex h-full flex-col gap-3 px-6">
                  <Badge variant="secondary">{documento.tipo}</Badge>
                  <h3 className="font-serif text-2xl font-semibold italic">
                    {documento.titulo}
                  </h3>
                  <p className="text-sm text-muted-foreground">{documento.data}</p>
                  <p className="flex-1 leading-relaxed text-muted-foreground">
                    {documento.texto}
                  </p>
                  <a
                    href={documento.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-medium underline-offset-4 hover:underline"
                  >
                    Ler no site da Santa Sé
                    <ExternalLink className="size-4" />
                  </a>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <section className="space-y-6">
          <header className="space-y-2">
            <p className="text-xs uppercase tracking-[0.22em] text-muted-foreground">
              Palavras do Papa
            </p>
            <h2 className="font-serif text-3xl font-bold tracking-tight">
              Frases e reflexões
            </h2>
          </header>

          <div className="grid gap-4 md:grid-cols-2">
            {PALAVRAS.map((palavra) => (
              <blockquote
                key={palavra.texto}
                className="flex h-full flex-col rounded-xl border bg-card p-6"
              >
                <p className="font-serif text-xl leading-relaxed italic">
                  “{palavra.texto}”
                </p>
                <footer className="mt-5 text-sm text-muted-foreground">
                  <a
                    href={palavra.href}
                    target="_blank"
                    rel="noreferrer"
                    className="underline-offset-4 hover:underline"
                  >
                    {palavra.fonte}
                  </a>
                  <span aria-hidden> · </span>
                  <span>{palavra.data}</span>
                </footer>
              </blockquote>
            ))}
          </div>
        </section>

        <section className="space-y-6 text-center">
          <header className="space-y-2">
            <p className="text-xs uppercase tracking-[0.22em] text-muted-foreground">
              8 de maio de 2025
            </p>
            <h2 className="font-serif text-3xl font-bold tracking-tight">
              Habemus Papam
            </h2>
          </header>

          <Card>
            <CardContent className="space-y-8 px-6 py-2 md:px-10">
              <div className="space-y-3 font-serif leading-relaxed">
                <p className="text-xl italic md:text-2xl">
                  Annuntio vobis gaudium magnum:
                </p>
                <p className="text-3xl font-bold md:text-4xl">Habemus Papam!</p>
                <p className="text-lg text-muted-foreground md:text-xl">
                  Eminentissimum ac Reverendissimum Dominum,
                  <br />
                  Dominum <strong className="text-foreground">Robertum Franciscum</strong>,
                  <br />
                  Sanctae Romanae Ecclesiae Cardinalem{" "}
                  <strong className="text-foreground">Prevost</strong>,
                  <br />
                  qui sibi nomen imposuit
                </p>
                <p className="text-3xl font-bold tracking-wide md:text-4xl">
                  Leonem XIV
                </p>
              </div>

              <Separator />

              <div className="space-y-3 font-serif leading-relaxed">
                <p className="text-lg italic text-muted-foreground">
                  Anuncio-vos uma grande alegria: temos Papa!
                </p>
                <p className="text-lg md:text-xl">
                  O eminentíssimo e reverendíssimo senhor,
                  <br />
                  o senhor <strong>Robert Francis</strong>,
                  <br />
                  Cardeal da Santa Igreja Romana{" "}
                  <strong>Prevost</strong>,
                  <br />
                  que tomou o nome de
                </p>
                <p className="text-3xl font-bold md:text-4xl">Leão XIV</p>
              </div>
            </CardContent>
          </Card>
          <p className="text-sm italic text-muted-foreground">
            Cidade do Vaticano, varanda da Basílica de São Pedro
          </p>
        </section>

        <section className="space-y-6">
          <header className="space-y-2 text-center">
            <p className="text-xs uppercase tracking-[0.22em] text-muted-foreground">
              Comunhão com o Sucessor de Pedro
            </p>
            <h2 className="font-serif text-3xl font-bold tracking-tight">
              Oração pelo Papa
            </h2>
          </header>

          <Card>
            <CardContent className="space-y-5 px-6 md:px-8">
              <dl className="space-y-3 font-serif text-lg leading-relaxed">
                {ORACAO_PELO_PAPA.versiculos.map((linha) => (
                  <div key={linha.texto} className="grid grid-cols-[2rem_1fr] gap-2">
                    <dt className="font-semibold">{linha.voz}</dt>
                    <dd>{linha.texto}</dd>
                  </div>
                ))}
              </dl>
              <Separator />
              <p className="font-serif text-lg leading-relaxed">
                <span className="font-semibold">Oremos. </span>
                {ORACAO_PELO_PAPA.oracao} Amém.
              </p>
            </CardContent>
          </Card>
        </section>

        <footer className="border-t pt-6 text-center text-sm text-muted-foreground">
          <p>
            Biografia, lema e textos citados segundo a Santa Sé.{" "}
            <a
              href="https://www.vatican.va/content/leo-xiv/pt/biography/documents/biografia_leone-xiv.html"
              target="_blank"
              rel="noreferrer"
              className="font-medium text-foreground underline-offset-4 hover:underline"
            >
              Ler a biografia oficial
            </a>
          </p>
        </footer>
      </div>
    </main>
  );
}
