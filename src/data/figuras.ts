import { figuraSchema, validarColecao, type Figura } from "@/lib/schemas";

const dados: Figura[] = [
  {
    numero: 1,
    titulo: "Formas evolutivas da Leishmania infantum",
    descricao:
      "A) Forma promastigota (presente no vetor flebotomíneo) e B) forma amastigota (predominante nas células do hospedeiro vertebrado).",
    fonte: "Freitas et al. (2022)",
    src: "/figuras/figura-01-formas.png",
    tipo: "literatura",
    categoria: "etiologia",
  },
  {
    numero: 2,
    titulo: "Ciclo biológico da Leishmania spp.",
    descricao:
      "Ciclo heteroxeno: o protozoário alterna entre o hospedeiro invertebrado (flebotomíneo) e o vertebrado (cão/humano), transformando-se entre as formas promastigota e amastigota a cada repasto sanguíneo.",
    fonte: "Rosar (2022)",
    src: "/figuras/figura-02-ciclo.png",
    tipo: "literatura",
    categoria: "ciclo",
  },
  {
    numero: 3,
    titulo: "Classificação dos animais quanto à exposição, infecção e doença",
    descricao:
      "Esquema que diferencia animais expostos, infectados e doentes — fundamental porque a manifestação clínica depende da resposta imune individual.",
    fonte: "Brasileish (2025)",
    src: "/figuras/figura-03-classificacao.png",
    tipo: "literatura",
    categoria: "imunologia",
  },
  {
    numero: 4,
    titulo: "Resposta imune e manifestações clínicas",
    descricao:
      "Cães com predomínio de linfócitos TH1 desenvolvem resposta celular protetora (assintomáticos); o predomínio de TH2 favorece a progressão da doença e o surgimento de sinais clínicos.",
    fonte: "Guia de bolso — CFMV (2020)",
    src: "/figuras/figura-04-resposta-imune.png",
    tipo: "literatura",
    categoria: "imunologia",
  },
  {
    numero: 5,
    titulo: "Testes para diagnóstico da Leishmaniose Canina",
    descricao:
      "Panorama dos métodos: sorológicos (RIFI, ELISA e testes rápidos imunocromatográficos), parasitológicos (citologia, histologia e cultura) e moleculares (PCR qualitativo ou quantitativo).",
    fonte: "Brasileish (2018)",
    src: "/figuras/figura-05-diagnostico.png",
    tipo: "literatura",
    categoria: "diagnostico",
  },
  {
    numero: 6,
    titulo: "Fármacos utilizados no tratamento da Leishmaniose",
    descricao:
      "Medicamentos de ação leishmanicida (Miltefosina, Marbofloxacina), leishmaniostática (Alopurinol) e imunomoduladora (Domperidona).",
    fonte: "Brasileish (2025)",
    src: "/figuras/figura-06-farmacos.png",
    tipo: "literatura",
    categoria: "tratamento",
  },
  {
    numero: 7,
    titulo:
      "Estadiamento, diagnóstico, sinais clínicos, tratamento e prognóstico",
    descricao:
      "Tabela de estadiamento clínico da LCan, relacionando achados laboratoriais, conduta terapêutica e prognóstico para cada estágio da doença.",
    fonte: "Brasileish (2025)",
    src: "/figuras/figura-07-estadiamento.png",
    tipo: "literatura",
    categoria: "tratamento",
  },
  {
    numero: 8,
    titulo: "Acompanhamento de cães com Leishmaniose Canina",
    descricao:
      "Fluxo de monitoramento periódico: novos PCR para avaliar a carga parasitária, além de exames laboratoriais e de imagem dos sistemas afetados.",
    fonte: "Brasileish (2025)",
    src: "/figuras/figura-08-acompanhamento.png",
    tipo: "literatura",
    categoria: "acompanhamento",
  },
  {
    numero: 9,
    titulo: "Lesão labial",
    descricao:
      "Pequena lesão no lábio observada em 28/11/2022, cerca de dois anos após o diagnóstico — primeiro sinal dermatológico da paciente.",
    fonte: "Arquivo pessoal (2022)",
    src: "/figuras/figura-09-lesao-labial.png",
    tipo: "clinica",
    categoria: "caso",
  },
  {
    numero: 10,
    titulo: "Lesão no coxim do membro torácico direito",
    descricao:
      "Lesão ulcerativa no coxim identificada em 26/08/2023, sem sinais de dor à palpação.",
    fonte: "Arquivo pessoal (2023)",
    src: "/figuras/figura-10-coxim.png",
    tipo: "clinica",
    categoria: "caso",
  },
  {
    numero: 11,
    titulo: "Edema nos jarretes dos membros",
    descricao:
      "Edema articular bilateral nos jarretes (08/05/2024). A PAAF revelou artropatia inflamatória, provável artrite infecciosa associada à Leishmaniose.",
    fonte: "Arquivo pessoal (2024)",
    src: "/figuras/figura-11a-edema-jarrete.png",
    tipo: "clinica",
    categoria: "caso",
  },
  {
    numero: 12,
    titulo: "Imunoterapia personalizada (Devax®)",
    descricao:
      "Imunoterapia personalizada feita por encomenda, utilizada como terapia adjuvante no controle clínico da doença.",
    fonte: "Arquivo pessoal (2024)",
    src: "/figuras/figura-12-imunoterapia.png",
    tipo: "clinica",
    categoria: "caso",
  },
  {
    numero: 13,
    titulo: "Recidiva da lesão no coxim",
    descricao:
      "Recidiva da lesão no coxim do membro torácico direito em 09/12/2025, um ano após a negativação da carga parasitária.",
    fonte: "Arquivo pessoal (2025)",
    src: "/figuras/figura-13-recidiva-coxim.png",
    tipo: "clinica",
    categoria: "caso",
  },
  {
    numero: 14,
    titulo: "Recidiva da lesão labial",
    descricao:
      "Recidiva da lesão labial em 09/12/2025, reforçando o caráter crônico e recidivante da Leishmaniose.",
    fonte: "Arquivo pessoal (2025)",
    src: "/figuras/figura-14-recidiva-labial.png",
    tipo: "clinica",
    categoria: "caso",
  },
];

export const figuras = validarColecao(figuraSchema, dados, "figuras");

/** Segunda foto do edema nos jarretes (Figura 11 possui duas imagens). */
export const figura11Extra = "/figuras/figura-11b-edema-jarrete.png";

export function getFigura(numero: number) {
  return figuras.find((f) => f.numero === numero);
}
