import {
  GRUPOS_MISTERIOS,
  ORACOES_TERCO,
  type MisterioChave,
} from "./santoTercoData";

export type PassoTerco = {
  id: string;
  secao: "inicio" | "dezena" | "conclusao";
  titulo: string;
  texto: string;
  detalhe?: string;
  misterioIndex?: number;
  aveAtual?: number;
  aveTotal?: number;
};

export function montarPassosTerco(chave: MisterioChave): PassoTerco[] {
  const grupo = GRUPOS_MISTERIOS[chave];
  const passos: PassoTerco[] = [
    {
      id: "sinal-inicial",
      secao: "inicio",
      titulo: "Sinal da Cruz",
      texto: ORACOES_TERCO.sinal,
    },
    {
      id: "credo",
      secao: "inicio",
      titulo: "Creio em Deus Pai",
      texto: ORACOES_TERCO.credo,
      detalhe: "Na cruz do terço",
    },
    {
      id: "pai-nosso-inicial",
      secao: "inicio",
      titulo: "Pai-Nosso",
      texto: ORACOES_TERCO.paiNosso,
      detalhe: "Na conta grande",
    },
  ];

  for (let i = 1; i <= 3; i += 1) {
    passos.push({
      id: `ave-inicial-${i}`,
      secao: "inicio",
      titulo: "Ave-Maria",
      texto: ORACOES_TERCO.aveMaria,
      detalhe: "Pela fé, a esperança e a caridade",
      aveAtual: i,
      aveTotal: 3,
    });
  }

  passos.push(
    {
      id: "gloria-inicial",
      secao: "inicio",
      titulo: "Glória ao Pai",
      texto: ORACOES_TERCO.gloria,
    },
    {
      id: "fatima-inicial",
      secao: "inicio",
      titulo: "Ó meu Jesus",
      texto: ORACOES_TERCO.fatima,
    },
  );

  grupo.mysteries.forEach((misterio, index) => {
    const numero = index + 1;
    passos.push({
      id: `anuncio-${numero}`,
      secao: "dezena",
      titulo: `${numero}º Mistério`,
      texto: misterio.titulo,
      detalhe: misterio.contemplacao,
      misterioIndex: index,
    });
    passos.push({
      id: `pai-nosso-${numero}`,
      secao: "dezena",
      titulo: "Pai-Nosso",
      texto: ORACOES_TERCO.paiNosso,
      misterioIndex: index,
    });

    for (let ave = 1; ave <= 10; ave += 1) {
      passos.push({
        id: `ave-${numero}-${ave}`,
        secao: "dezena",
        titulo: "Ave-Maria",
        texto: ORACOES_TERCO.aveMaria,
        misterioIndex: index,
        aveAtual: ave,
        aveTotal: 10,
      });
    }

    passos.push(
      {
        id: `gloria-${numero}`,
        secao: "dezena",
        titulo: "Glória ao Pai",
        texto: ORACOES_TERCO.gloria,
        misterioIndex: index,
      },
      {
        id: `fatima-${numero}`,
        secao: "dezena",
        titulo: "Ó meu Jesus",
        texto: ORACOES_TERCO.fatima,
        misterioIndex: index,
      },
    );
  });

  passos.push(
    {
      id: "infinitas-gracas",
      secao: "conclusao",
      titulo: "Infinitas graças",
      texto: ORACOES_TERCO.infinitasGracas,
    },
    {
      id: "salve-rainha",
      secao: "conclusao",
      titulo: "Salve-Rainha",
      texto: ORACOES_TERCO.salveRainha,
    },
    {
      id: "sinal-final",
      secao: "conclusao",
      titulo: "Sinal da Cruz",
      texto: ORACOES_TERCO.sinal,
    },
  );

  return passos;
}
