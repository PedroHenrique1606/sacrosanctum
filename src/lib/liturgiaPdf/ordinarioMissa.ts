import { PrayersContent } from "@/pages/oracoes/prayes";
import { ritoComunhaoData } from "@/pages/ritoComunhao/ritoComunhaoData";
import type { LiturgicalContext } from "./liturgicalContext";
import { tituloContem } from "./liturgicalContext";

export const GLORIA = [
  "Glória a Deus nas alturas, e paz na terra aos homens por ele amados.",
  "Senhor Deus, rei dos céus, Deus Pai todo-poderoso: nós vos louvamos, nós vos bendizemos, nós vos adoramos, nós vos glorificamos, nós vos damos graças por vossa imensa glória.",
  "Senhor Jesus Cristo, Filho Unigênito, Senhor Deus, Cordeiro de Deus, Filho de Deus Pai.",
  "Vós que tirais o pecado do mundo, tende piedade de nós.",
  "Vós que tirais o pecado do mundo, acolhei a nossa súplica.",
  "Vós que estais à direita do Pai, tende piedade de nós.",
  "Só vós sois o Santo, só vós, o Senhor, só vós, o Altíssimo, Jesus Cristo, com o Espírito Santo, na glória de Deus Pai. Amém.",
];

export const SANTO =
  "Santo, Santo, Santo, Senhor Deus do universo! O céu e a terra proclamam a vossa glória. Hosana nas alturas! Bendito o que vem em nome do Senhor! Hosana nas alturas!";

export function deveCantarGloria(ctx: LiturgicalContext): boolean {
  if (ctx.tempo === "advento" || ctx.tempo === "quaresma") {
    return ctx.isSolenidade || ctx.isFesta;
  }
  return ctx.isDomingo || ctx.isSolenidade || ctx.isFesta;
}

export function deveDizerCredo(ctx: LiturgicalContext): boolean {
  return ctx.isDomingo || ctx.isSolenidade;
}

export function textoCredo(): string {
  return (
    PrayersContent.find((oracao) => oracao.id === "creed_nicene")?.content ?? ""
  );
}

export function nomePrefacio(ctx: LiturgicalContext): string {
  if (tituloContem(ctx, "epifania")) return "Prefácio da Epifania do Senhor";
  if (
    ctx.isOitavaNatal ||
    ctx.tempo === "natal" ||
    tituloContem(ctx, "natal", "sagrada familia", "maria mae de deus")
  ) {
    return "Prefácio do Natal do Senhor";
  }
  if (tituloContem(ctx, "batismo")) return "Prefácio do Batismo do Senhor";
  if (tituloContem(ctx, "pentecostes")) return "Prefácio de Pentecostes";
  if (tituloContem(ctx, "ascensao")) return "Prefácio da Ascensão do Senhor";
  if (ctx.tempo === "pascoa") return "Prefácio pascal";
  if (ctx.tempo === "advento") return "Prefácio do Advento";
  if (ctx.tempo === "quaresma") return "Prefácio da Quaresma";
  if (ctx.isDomingo) return "Prefácio dos Domingos do Tempo Comum";
  return "Prefácio próprio do dia, conforme o Missal Romano";
}

export function secoesRitoComunhao() {
  return ritoComunhaoData.secoes.filter((secao) => secao.numero !== "139");
}
