import type { MisterioChave } from "./santoTercoData";

const MISTERIOS_POR_DIA: MisterioChave[] = [
  "Gloriosos",
  "Gozosos",
  "Dolorosos",
  "Gloriosos",
  "Luz",
  "Dolorosos",
  "Gozosos",
];

function inicioDoDia(data: Date): Date {
  return new Date(data.getFullYear(), data.getMonth(), data.getDate());
}

function domingoPascoa(ano: number): Date {
  const a = ano % 19;
  const b = Math.floor(ano / 100);
  const c = ano % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const mes = Math.floor((h + l - 7 * m + 114) / 31);
  const dia = ((h + l - 7 * m + 114) % 31) + 1;
  return new Date(ano, mes - 1, dia);
}

function inicioAdvento(ano: number): Date {
  const natal = new Date(ano, 11, 25);
  const recuo = natal.getDay() === 0 ? 28 : natal.getDay() + 21;
  return new Date(ano, 11, 25 - recuo);
}

function domingoEpifaniaBrasil(ano: number): Date {
  for (let dia = 2; dia <= 8; dia += 1) {
    const data = new Date(ano, 0, dia);
    if (data.getDay() === 0) return data;
  }
  return new Date(ano, 0, 2);
}

function domingoBatismo(ano: number): Date {
  const epifania = domingoEpifaniaBrasil(ano);
  if (epifania.getDate() >= 7) {
    return new Date(ano, 0, epifania.getDate() + 1);
  }
  return new Date(ano, 0, epifania.getDate() + 7);
}

function estaNoAdvento(data: Date): boolean {
  const inicio = inicioAdvento(data.getFullYear());
  const natal = new Date(data.getFullYear(), 11, 25);
  return data >= inicio && data < natal;
}

function estaNoTempoDoNatal(data: Date): boolean {
  const natalAnoAnterior = new Date(data.getFullYear() - 1, 11, 25);
  const batismo = domingoBatismo(data.getFullYear());
  const natalAtual = new Date(data.getFullYear(), 11, 25);
  return (
    (data >= natalAnoAnterior && data <= batismo && data.getMonth() === 0) ||
    data >= natalAtual
  );
}

function estaNaQuaresma(data: Date): boolean {
  const pascoa = domingoPascoa(data.getFullYear());
  const cinzas = new Date(pascoa);
  cinzas.setDate(pascoa.getDate() - 46);
  const sabadoSanto = new Date(pascoa);
  sabadoSanto.setDate(pascoa.getDate() - 1);
  return data >= cinzas && data <= sabadoSanto;
}

export function misteriosDoDia(data = new Date()): {
  chave: MisterioChave;
  diaSemana: string;
  motivo: string;
} {
  const dia = inicioDoDia(data);
  const diaSemana = new Intl.DateTimeFormat("pt-BR", {
    weekday: "long",
  }).format(dia);

  if (dia.getDay() !== 0) {
    return {
      chave: MISTERIOS_POR_DIA[dia.getDay()],
      diaSemana,
      motivo: "Mistérios próprios deste dia da semana",
    };
  }

  if (estaNoAdvento(dia) || estaNoTempoDoNatal(dia)) {
    return {
      chave: "Gozosos",
      diaSemana,
      motivo: "Domingo do Advento ou do Natal: Mistérios Gozosos",
    };
  }

  if (estaNaQuaresma(dia)) {
    return {
      chave: "Dolorosos",
      diaSemana,
      motivo: "Domingo da Quaresma: Mistérios Dolorosos",
    };
  }

  return {
    chave: "Gloriosos",
    diaSemana,
    motivo: "Domingo: Mistérios Gloriosos",
  };
}
