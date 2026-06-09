import {
  timelineEventSchema,
  validarColecao,
  type TimelineEvent,
} from "@/lib/schemas";

/**
 * Linha do tempo do acompanhamento da paciente "Madona" (cadela, raça Labrador),
 * reconstruída em ordem cronológica a partir do Relato de Caso do TCC.
 * Período: dezembro/2020 a dezembro/2025 (~5 anos).
 */
const dados: TimelineEvent[] = [
  {
    id: "diagnostico",
    data: "30 de dezembro de 2020",
    dataISO: "2020-12-30",
    ano: 2020,
    titulo: "Diagnóstico inicial",
    resumo:
      "Madona dá entrada na clínica no Rio de Janeiro com teste imunocromatográfico positivo da prefeitura. Assintomática.",
    detalhes: [
      "Teste imunocromatográfico (Alere Leishmaniose Ac) da prefeitura positivo para Leishmaniose.",
      "A paciente não apresentava nenhuma sintomatologia clínica — estava assintomática.",
      "Coleta de sangue para hemograma e bioquímica (check-up).",
      "Hemograma: monocitopenia (107/µL; ref. 150–1350) e hiperproteinemia (proteína plasmática 10,0 g/dL; ref. 5,8–8,0).",
      "Bioquímica (ureia e creatinina): sem alterações.",
    ],
    marco: "diagnostico",
    anexos: ["anexo-01", "anexo-02"],
  },
  {
    id: "inicio-tratamento",
    data: "30 de dezembro de 2020",
    dataISO: "2020-12-30",
    ano: 2020,
    titulo: "Início do tratamento",
    resumo:
      "Tratamento iniciado mesmo sem PCR quantitativo, com tríade leishmanicida, leishmaniostático e imunomodulador.",
    detalhes: [
      "Miltefosina (Milteforan®) 2 mg/kg, SID, por 28 dias — leishmanicida.",
      "Alopurinol 15 mg/kg, BID, por 6 meses — leishmaniostático.",
      "Domperidona 1 mg/kg, BID, por 30 dias — imunomodulador.",
      "Recomendado o uso de coleira repelente como medida preventiva.",
    ],
    marco: "tratamento",
    figuras: [6],
  },
  {
    id: "vacina-inicio",
    data: "Janeiro de 2021",
    dataISO: "2021-01-30",
    ano: 2021,
    titulo: "Início das vacinas semestrais",
    resumo:
      "Um mês depois, iniciam-se as aplicações semestrais de dose dupla da vacina Leishtec®.",
    detalhes: [
      "Aplicações semestrais (a cada seis meses) de dose dupla da vacina Leishtec®, utilizada na época para Leishmaniose.",
      "Observação: em 2023 a Leishtec® teve a autorização suspensa pelo MAPA por baixa eficácia.",
    ],
    marco: "vacina",
  },
  {
    id: "2021-2022",
    data: "2021 e 2022",
    dataISO: "2021-06-01",
    ano: 2021,
    titulo: "Período estável",
    resumo:
      "Retornos apenas para as aplicações semestrais da vacina e um caso isolado de otite.",
    detalhes: [
      "Durante 2021 e 2022, a paciente retornou à clínica apenas para as aplicações semestrais da vacina.",
      "Registro de um caso isolado de otite.",
    ],
    marco: "vacina",
  },
  {
    id: "primeiros-sinais",
    data: "28 de novembro de 2022",
    dataISO: "2022-11-28",
    ano: 2022,
    titulo: "Primeiros sinais dermatológicos",
    resumo:
      "Cerca de dois anos após o diagnóstico, surgem lesões descamativas nos membros posteriores e uma pequena lesão labial.",
    detalhes: [
      "Lesões descamativas na face interna dos membros posteriores.",
      "Pequena lesão labial (Figura 9).",
      "Reiniciado: Miltefosina (Milteforan®) 2 mg/kg SID por 28 dias + Alopurinol 15 mg/kg BID por 6 meses, novamente sem PCR quantitativo.",
    ],
    marco: "recidiva",
    figuras: [9],
  },
  {
    id: "vacina-2023",
    data: "28 de janeiro de 2023",
    dataISO: "2023-01-28",
    ano: 2023,
    titulo: "Reforço vacinal",
    resumo: "Aplicação da dose dupla semestral da vacina Leishtec®.",
    detalhes: [
      "Dose dupla semestral da vacina Leishtec® para Leishmaniose.",
    ],
    marco: "vacina",
  },
  {
    id: "exames-clinica-popular",
    data: "6 de junho de 2023",
    dataISO: "2023-06-06",
    ano: 2023,
    titulo: "Bateria de exames complementares",
    resumo:
      "Hemograma, bioquímica, radiografia e ultrassonografia abdominal revelam alterações hepáticas.",
    detalhes: [
      "Hemograma: sem alterações no eritrograma e leucograma.",
      "Bioquímica: ALT aumentada (121,8 U/L; ref. 10–80) e fosfatase alcalina aumentada (256,7 U/L; ref. 20–155).",
      "Radiografia abdominal: normal.",
      "Ultrassonografia abdominal: fígado com ecogenicidade diminuída (processo inflamatório), estômago com espessamento de parede (0,63 cm — gastrite) e conteúdo gasoso.",
    ],
    marco: "exame",
    anexos: ["anexo-03", "anexo-04", "anexo-05", "anexo-06"],
  },
  {
    id: "lesao-coxim",
    data: "26 de agosto de 2023",
    dataISO: "2023-08-26",
    ano: 2023,
    titulo: "Lesão no coxim",
    resumo:
      "Lesão no coxim do membro torácico direito, sem sinais de dor à palpação.",
    detalhes: [
      "Lesão no coxim do membro torácico direito (Figura 10).",
      "A paciente não demonstrou sinais de dor no local.",
    ],
    marco: "recidiva",
    figuras: [10],
  },
  {
    id: "edema-jarretes",
    data: "8 de maio de 2024",
    dataISO: "2024-05-08",
    ano: 2024,
    titulo: "Edema articular e artrite",
    resumo:
      "Vacinas anuais, otite externa e edema bilateral nos jarretes investigado por PAAF. Inclusão da Marbofloxacina.",
    detalhes: [
      "Otite externa no ouvido esquerdo — tratada com Easotic® (1 mL em cada ouvido, SID, por 7 dias).",
      "Edema articular nos dois jarretes (Figura 11). PAAF dos dois membros encaminhada para citologia.",
      "Laudo citopatológico: artropatia inflamatória, provável artrite infecciosa, possivelmente associada à Leishmaniose.",
      "Hemograma: agregados plaquetários e hiperproteinemia (9,0 g/dL).",
      "Bioquímica: ALT 219,5 U/L, fosfatase alcalina 207,4 U/L e proteínas totais 7,8 g/dL — todas elevadas.",
      "Sugerida a imunoterapia personalizada Devax® (Figura 12). Prescritos Silimarina (hepatoprotetor) e Marbofloxacina 2 mg/kg SID por 28 dias.",
    ],
    marco: "recidiva",
    figuras: [11, 12],
    anexos: ["anexo-07", "anexo-08", "anexo-09"],
  },
  {
    id: "devax-1",
    data: "1 de junho de 2024",
    dataISO: "2024-06-01",
    ano: 2024,
    titulo: "1ª dose da imunoterapia Devax®",
    resumo:
      "Paciente em uso de Marbofloxacina e Silimarina recebe a primeira dose da imunoterapia.",
    detalhes: [
      "Em uso de Marbofloxacina e Silimarina.",
      "Aplicação da primeira dose da imunoterapia personalizada Devax®.",
    ],
    marco: "tratamento",
  },
  {
    id: "devax-2",
    data: "10 de junho de 2024",
    dataISO: "2024-06-10",
    ano: 2024,
    titulo: "Revisão e 2ª dose Devax®",
    resumo:
      "Após 28 dias de Marbofloxacina, lesões persistem; aplicada a segunda dose da imunoterapia.",
    detalhes: [
      "A lesão no coxim permaneceu sem cicatrização.",
      "Manteve o edema nas articulações dos membros anteriores e a pequena lesão labial.",
      "Aplicada a segunda dose da imunoterapia Devax®.",
    ],
    marco: "tratamento",
  },
  {
    id: "devax-3-4",
    data: "24/07 e 17/08 de 2024",
    dataISO: "2024-07-24",
    ano: 2024,
    titulo: "3ª e 4ª doses da imunoterapia",
    resumo:
      "Sequência da imunoterapia Devax® com a terceira (24/07) e quarta (17/08) doses.",
    detalhes: [
      "24 de julho de 2024: terceira dose da imunoterapia Devax®.",
      "17 de agosto de 2024: quarta dose da imunoterapia Devax®.",
    ],
    marco: "tratamento",
  },
  {
    id: "perda-peso",
    data: "4 de novembro de 2024",
    dataISO: "2024-11-04",
    ano: 2024,
    titulo: "Perda de peso e novas recidivas",
    resumo:
      "Paciente perde 3 kg e apresenta recidiva das lesões. Indicado o protocolo completo com PCR de medula óssea.",
    detalhes: [
      "Perda de 3 kg de agosto até a consulta; recidiva das lesões no coxim e no lábio.",
      "Hemograma: hiperproteinemia (9,0 g/dL).",
      "Bioquímica: ALT 244,1 UI/L, fosfatase alcalina 271,9 UI/L, proteínas totais 8,1 g/dL e globulina 5,2 g/dL — elevadas.",
      "Sugerido o protocolo completo: PCR RT quantitativo de medula óssea e, conforme o resultado, novo ciclo com Milteforan®.",
    ],
    marco: "recidiva",
    anexos: ["anexo-10", "anexo-11"],
  },
  {
    id: "pcr-inicial",
    data: "7 de novembro de 2024",
    dataISO: "2024-11-07",
    ano: 2024,
    titulo: "PCR de medula: alta carga parasitária",
    resumo:
      "PCR RT quantitativo da medula óssea detecta 920.431 cópias de DNA/µL. Iniciado novo ciclo de Milteforan®.",
    detalhes: [
      "PCR RT quantitativo de Leishmania infantum em medula óssea: 920.431 cópias de DNA do patógeno por µL.",
      "Resultado confirma persistência de elevada carga parasitária apesar dos tratamentos anteriores.",
      "Iniciado tratamento com Milteforan® (miltefosina) 2 mg/kg SID por 28 dias.",
    ],
    marco: "exame",
    anexos: ["anexo-12"],
  },
  {
    id: "pcr-negativado",
    data: "19 de dezembro de 2024",
    dataISO: "2024-12-19",
    ano: 2024,
    titulo: "Carga parasitária negativada",
    resumo:
      "Após 28 dias de Milteforan®, novo PCR quantitativo NÃO detecta carga parasitária na medula óssea.",
    detalhes: [
      "Nova punção de medula óssea para PCR quantitativo pós-tratamento.",
      "Resultado: carga parasitária NÃO detectada na medula óssea da paciente.",
      "Resposta satisfatória ao tratamento — marco mais importante do acompanhamento.",
    ],
    marco: "sucesso",
    anexos: ["anexo-13"],
  },
  {
    id: "recidiva-2025",
    data: "9 de dezembro de 2025",
    dataISO: "2025-12-09",
    ano: 2025,
    titulo: "Recidiva após um ano",
    resumo:
      "Um ano depois, sem recidiva até então, as lesões no coxim e no lábio retornam. Reforça o caráter crônico da doença.",
    detalhes: [
      "Recidiva da lesão no coxim do membro torácico direito (Figura 13) e da lesão labial (Figura 14).",
      "Hemograma: anisocitose discreta, monocitopenia (90; ref. 150–1350), agregados plaquetários e hiperproteinemia (9,8 g/dL).",
      "Bioquímica: ALT 273,7 UI/L, fosfatase alcalina 390,9 UI/L e proteínas totais 7,6 g/dL — sinais de alteração hepática.",
      "Prescrito Alopurinol 10 mg/kg, BID, por 6 meses.",
      "Após esta data, a paciente não realizou mais PCR nem exames de rotina na clínica.",
    ],
    marco: "recidiva",
    figuras: [13, 14],
    anexos: ["anexo-14", "anexo-15"],
  },
];

export const timeline = validarColecao(timelineEventSchema, dados, "timeline");
