import { PrayersContent } from "@/pages/oracoes/prayes";

export type MisterioChave = "Gozosos" | "Luz" | "Dolorosos" | "Gloriosos";

export type Misterio = {
  titulo: string;
  fruto: string;
  contemplacao: string;
  referencia: string;
  passagem: string;
};

export type GrupoMisterios = {
  chave: MisterioChave;
  titulo: string;
  dias: string;
  mysteries: Misterio[];
};

function textoOracao(id: string, fallback: string): string {
  return PrayersContent.find((oracao) => oracao.id === id)?.content ?? fallback;
}

function comAmen(texto: string): string {
  const limpo = texto.trim().replace(/\.+$/, "");
  return /am[eé]m$/i.test(limpo) ? `${limpo}.` : `${limpo}. Amém.`;
}

export const ORACOES_TERCO = {
  sinal: "Em nome do Pai, e do Filho, e do Espírito Santo. Amém.",
  credo: comAmen(
    textoOracao(
      "creed",
      "Creio em Deus Pai todo-poderoso, criador do céu e da terra.",
    ),
  ),
  paiNosso: textoOracao(
    "lord_prayer",
    "Pai nosso que estais nos céus, santificado seja o Vosso nome.",
  ),
  aveMaria: textoOracao(
    "hail_mary",
    "Ave Maria, cheia de graça, o Senhor é convosco.",
  ),
  gloria: textoOracao(
    "glory_be",
    "Glória ao Pai, ao Filho e ao Espírito Santo. Amém.",
  ),
  fatima:
    "Ó meu Jesus, perdoai-nos, livrai-nos do fogo do inferno, levai as almas todas para o céu e socorrei principalmente as que mais precisarem.",
  infinitasGracas:
    "Infinitas graças vos damos, soberana Rainha, pelos benefícios que todos os dias recebemos de vossas mãos maternais. Dignai-vos, agora e para sempre, tomar-nos debaixo de vosso poderoso amparo e, para mais vos agradecer, vos saudamos com uma Salve-Rainha.",
  salveRainha: textoOracao(
    "salve_regina",
    "Salve, Rainha, Mãe de misericórdia, vida, doçura e esperança nossa, salve!",
  ),
};

export const GRUPOS_MISTERIOS: Record<MisterioChave, GrupoMisterios> = {
  Gozosos: {
    chave: "Gozosos",
    titulo: "Mistérios Gozosos",
    dias: "Segunda-feira, sábado e domingos do Advento e do Natal",
    mysteries: [
      {
        titulo: "A anunciação do Anjo a Nossa Senhora",
        fruto: "Humildade",
        contemplacao:
          "O Anjo Gabriel anuncia a Maria que ela será a Mãe do Salvador. No silêncio de Nazaré, ela se entrega inteiramente à vontade de Deus.",
        referencia: "Lc 1,30-31.38",
        passagem:
          "O anjo disse-lhe: “Não temas, Maria, pois encontraste graça diante de Deus. Eis que conceberás e darás à luz um filho, e lhe porás o nome de Jesus.” Então Maria disse: “Eis aqui a serva do Senhor. Faça-se em mim segundo a tua palavra.”",
      },
      {
        titulo: "A visitação de Nossa Senhora a Santa Isabel",
        fruto: "Caridade para com o próximo",
        contemplacao:
          "Maria vai às pressas servir Isabel. No encontro das duas mães, João Batista exulta e Isabel proclama Maria bendita entre as mulheres.",
        referencia: "Lc 1,41-42",
        passagem:
          "Quando Isabel ouviu a saudação de Maria, a criança saltou de alegria em seu ventre e Isabel ficou cheia do Espírito Santo. Com um grande grito, exclamou: “Bendita és tu entre as mulheres e bendito é o fruto do teu ventre!”",
      },
      {
        titulo: "O nascimento de Jesus em Belém",
        fruto: "Espírito de pobreza e desapego",
        contemplacao:
          "O Filho de Deus nasce pobre, deitado numa manjedoura. Os pastores e os anjos reconhecem nele o Salvador do mundo.",
        referencia: "Lc 2,6-7",
        passagem:
          "Enquanto estavam em Belém, completaram-se os dias para o parto, e Maria deu à luz o seu filho primogênito. Envolveu-o em faixas e deitou-o numa manjedoura, pois não havia lugar para eles na hospedaria.",
      },
      {
        titulo: "A apresentação do Menino Jesus no Templo",
        fruto: "Obediência e pureza de coração",
        contemplacao:
          "Maria e José apresentam Jesus no Templo. Simeão o reconhece como luz das nações e anuncia a Maria a espada que lhe traspassará a alma.",
        referencia: "Lc 2,34-35",
        passagem:
          "Simeão os abençoou e disse a Maria, sua mãe: “Eis que este menino está destinado a ser causa de queda e de reerguimento para muitos em Israel, e a ser um sinal de contradição. Quanto a ti, uma espada te traspassará a alma.”",
      },
      {
        titulo: "A perda e o encontro do Menino Jesus no Templo",
        fruto: "Alegria de encontrar Jesus",
        contemplacao:
          "Depois de três dias de busca, Maria e José encontram Jesus no Templo, entre os doutores. Ele revela que deve ocupar-se das coisas do Pai.",
        referencia: "Lc 2,48-49",
        passagem:
          "Sua mãe lhe disse: “Meu filho, por que agiste assim conosco? Olha que teu pai e eu, aflitos, te procurávamos.” Ele respondeu: “Por que me procuráveis? Não sabíeis que eu devo estar na casa de meu Pai?”",
      },
    ],
  },
  Luz: {
    chave: "Luz",
    titulo: "Mistérios Luminosos",
    dias: "Quinta-feira",
    mysteries: [
      {
        titulo: "O Batismo de Jesus no rio Jordão",
        fruto: "Abertura ao Espírito Santo",
        contemplacao:
          "Jesus entra nas águas do Jordão. O céu se abre, o Espírito desce como pomba e o Pai o proclama Filho amado.",
        referencia: "Mt 3,16-17",
        passagem:
          "Assim que foi batizado, Jesus saiu da água. O céu se abriu e ele viu o Espírito de Deus descendo como pomba e pousando sobre ele. E uma voz dos céus dizia: “Este é o meu Filho amado, em quem eu me comprazo.”",
      },
      {
        titulo: "A autorrevelação de Jesus nas bodas de Caná",
        fruto: "Confiança na intercessão de Maria",
        contemplacao:
          "A pedido de Maria, Jesus realiza o primeiro sinal e transforma a água em vinho. Os discípulos creem nele.",
        referencia: "Jo 2,5.11",
        passagem:
          "A mãe de Jesus disse aos serventes: “Fazei tudo o que ele vos disser.” Esse foi o início dos sinais de Jesus, em Caná da Galileia. Ele manifestou a sua glória, e os seus discípulos creram nele.",
      },
      {
        titulo: "O anúncio do Reino de Deus e o convite à conversão",
        fruto: "Conversão do coração",
        contemplacao:
          "Jesus proclama que o Reino de Deus está próximo e chama cada pessoa à conversão e à fé no Evangelho.",
        referencia: "Mc 1,15",
        passagem:
          "Jesus dizia: “Completou-se o tempo, e o Reino de Deus está próximo. Convertei-vos e crede no Evangelho.”",
      },
      {
        titulo: "A Transfiguração de Jesus",
        fruto: "Desejo de santidade",
        contemplacao:
          "No monte, Jesus manifesta a sua glória diante de Pedro, Tiago e João. O Pai manda: “Ouvi-o.”",
        referencia: "Mt 17,2.5",
        passagem:
          "Jesus foi transfigurado diante deles: o seu rosto brilhou como o sol e as suas roupas ficaram brancas como a luz. Da nuvem saiu uma voz: “Este é o meu Filho amado, em quem eu me comprazo. Ouvi-o!”",
      },
      {
        titulo: "A instituição da Eucaristia",
        fruto: "Adoração e amor à Eucaristia",
        contemplacao:
          "Na Última Ceia, Jesus dá o seu Corpo e o seu Sangue e manda celebrar esse memorial até que ele venha.",
        referencia: "Lc 22,19-20",
        passagem:
          "Tomou o pão, deu graças, partiu-o e deu-o a eles, dizendo: “Isto é o meu corpo, que é dado por vós. Fazei isto em memória de mim.” Depois da ceia, fez o mesmo com o cálice, dizendo: “Este cálice é a nova aliança no meu sangue, que é derramado por vós.”",
      },
    ],
  },
  Dolorosos: {
    chave: "Dolorosos",
    titulo: "Mistérios Dolorosos",
    dias: "Terça-feira, sexta-feira e domingos da Quaresma",
    mysteries: [
      {
        titulo: "A agonia de Jesus no Horto das Oliveiras",
        fruto: "Contrição e conformidade com a vontade de Deus",
        contemplacao:
          "Jesus reza no Getsêmani, aceita o cálice da Paixão e sua alma fica triste até a morte.",
        referencia: "Lc 22,42.44",
        passagem:
          "Jesus dizia: “Pai, se queres, afasta de mim este cálice; contudo, não se faça a minha vontade, mas a tua.” Entrou em agonia e orava com mais insistência, e o seu suor tornou-se como gotas de sangue que caíam no chão.",
      },
      {
        titulo: "A flagelação de Jesus",
        fruto: "Pureza e domínio dos sentidos",
        contemplacao:
          "Jesus é amarrado à coluna e cruelmente flagelado. Ele oferece o próprio corpo pela nossa salvação.",
        referencia: "Jo 19,1",
        passagem:
          "Pilatos então mandou flagelar Jesus.",
      },
      {
        titulo: "A coroação de espinhos",
        fruto: "Coragem e humildade",
        contemplacao:
          "Os soldados zombam de Jesus, vestem-no de púrpura e lhe põem na cabeça uma coroa de espinhos.",
        referencia: "Mt 27,28-29",
        passagem:
          "Despiram-no e vestiram-no com um manto vermelho. Depois teceram uma coroa de espinhos, puseram-na em sua cabeça e lhe deram uma vara na mão direita. Ajoelhando-se diante dele, caçoavam: “Salve, rei dos judeus!”",
      },
      {
        titulo: "Jesus carrega a cruz até o Calvário",
        fruto: "Paciência nas cruzes de cada dia",
        contemplacao:
          "Jesus toma sobre si a cruz e caminha até o Calvário, ensinando-nos a segui-lo no sacrifício.",
        referencia: "Jo 19,17",
        passagem:
          "Jesus saiu carregando a própria cruz para o lugar chamado Calvário, em hebraico Gólgota.",
      },
      {
        titulo: "A crucifixão e morte de Jesus",
        fruto: "Perseverança e salvação das almas",
        contemplacao:
          "Jesus é pregado na cruz, perdoa os pecadores, entrega Maria como Mãe e oferece a vida pela redenção do mundo.",
        referencia: "Lc 23,46",
        passagem:
          "Jesus deu um forte grito: “Pai, em tuas mãos entrego o meu espírito.” Dizendo isso, expirou.",
      },
    ],
  },
  Gloriosos: {
    chave: "Gloriosos",
    titulo: "Mistérios Gloriosos",
    dias: "Quarta-feira e domingos fora do Advento, do Natal e da Quaresma",
    mysteries: [
      {
        titulo: "A ressurreição de Jesus",
        fruto: "Fé",
        contemplacao:
          "Ao terceiro dia, Jesus ressuscita glorioso. A morte foi vencida e a vida nova começa.",
        referencia: "Mt 28,5-6",
        passagem:
          "O anjo disse às mulheres: “Não tenhais medo. Sei que procurais Jesus, o crucificado. Ele não está aqui: ressuscitou, como havia dito.”",
      },
      {
        titulo: "A ascensão de Jesus ao Céu",
        fruto: "Esperança e desejo do Céu",
        contemplacao:
          "Jesus sobe ao Céu diante dos discípulos e nos prepara um lugar junto do Pai.",
        referencia: "At 1,9.11",
        passagem:
          "Enquanto olhavam, Jesus foi elevado às alturas, e uma nuvem o ocultou de seus olhos. Os anjos disseram: “Esse Jesus que foi levado dentre vós para o céu virá do mesmo modo como o vistes partir.”",
      },
      {
        titulo: "A vinda do Espírito Santo sobre os Apóstolos",
        fruto: "Dons do Espírito Santo",
        contemplacao:
          "No Pentecostes, o Espírito Santo desce sobre Maria e os Apóstolos e os envia a anunciar o Evangelho.",
        referencia: "At 2,3-4",
        passagem:
          "Apareceram-lhes línguas como de fogo, que se repartiram e pousaram sobre cada um deles. Todos ficaram cheios do Espírito Santo.",
      },
      {
        titulo: "A Assunção de Nossa Senhora ao Céu",
        fruto: "Graça de uma boa morte",
        contemplacao:
          "Terminada a sua vida terrena, Maria é elevada ao Céu em corpo e alma, primícia da ressurreição prometida aos fiéis.",
        referencia: "Tradição da Igreja · cf. Lc 1,48-49",
        passagem:
          "Maria disse: “Desde agora todas as gerações me chamarão bem-aventurada, porque o Todo-poderoso fez em mim grandes coisas.” A Igreja contempla na Assunção a vitória de Cristo também na Mãe do Senhor.",
      },
      {
        titulo: "A coroação de Nossa Senhora como Rainha do Céu e da Terra",
        fruto: "Confiança na intercessão de Maria",
        contemplacao:
          "Maria é coroada Rainha e continua a interceder por seus filhos, conduzindo-os a Jesus.",
        referencia: "Tradição da Igreja · cf. Ap 12,1",
        passagem:
          "Apareceu no céu um grande sinal: uma mulher vestida com o sol, tendo a lua debaixo dos pés e sobre a cabeça uma coroa de doze estrelas.",
      },
    ],
  },
};

export const ORDEM_MISTERIOS: MisterioChave[] = [
  "Gozosos",
  "Luz",
  "Dolorosos",
  "Gloriosos",
];
