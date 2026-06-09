import { secaoSchema, validarColecao, type Secao } from "@/lib/schemas";

/** Seções teóricas (Introdução do TCC) sobre a Leishmaniose Visceral Canina. */
const secoesIntro: Secao[] = [
  {
    id: "epidemiologia",
    titulo: "Epidemiologia",
    paragrafos: [
      "A LVC é uma antropozoonose — enfermidade transmitida de animais para humanos — considerada pela OMS uma das doenças de maior impacto na saúde pública e uma das principais doenças negligenciadas do mundo, podendo levar o animal ao óbito.",
      "Segundo o Ministério da Saúde, os casos em cães frequentemente antecedem os casos humanos, evidenciando a importância dos reservatórios caninos. A região Nordeste do Brasil é a área de maior endemicidade.",
      "Cerca de 80% dos cães infectados são assintomáticos, dificultando o diagnóstico. O perfil epidemiológico aponta predomínio em animais jovens, associado à imaturidade do sistema imunológico.",
    ],
  },
  {
    id: "etiologia",
    titulo: "Etiologia",
    paragrafos: [
      "O agente etiológico é o protozoário Leishmania infantum (ordem Kinetoplastida, família Trypanosomatidae). Infecções por L. amazonensis também têm sido relatadas no Brasil.",
      "É um parasito intracelular obrigatório do sistema fagocítico mononuclear. No hospedeiro vertebrado predomina a forma amastigota; nos vetores flebotomíneos, a forma promastigota.",
    ],
    figura: 1,
  },
  {
    id: "vetor",
    titulo: "Vetor",
    paragrafos: [
      "A transmissão ocorre primariamente pela picada da fêmea hematófaga de flebotomíneos do gênero Lutzomyia, espécie Lu. longipalpis — a principal transmissora no Brasil.",
      "Conhecido como “mosquito-palha”, “asa dura” ou “birigui”, o vetor tem hábitos crepusculares e noturnos e se adapta a altas temperaturas e umidade, coincidindo com os picos de casos.",
    ],
  },
  {
    id: "reservatorio",
    titulo: "Reservatório",
    paragrafos: [
      "Reservatórios são mamíferos não humanos capazes de infectar vetores por longos períodos. No Brasil, o cão é o principal reservatório em áreas urbanas devido à sua proximidade com o ambiente domiciliar.",
      "Por serem mais suscetíveis, os parasitas se multiplicam com facilidade, aumentando a carga parasitária circulante e favorecendo a transmissão aos vetores durante o repasto sanguíneo.",
    ],
  },
  {
    id: "ciclo",
    titulo: "Ciclo biológico e patogenia",
    paragrafos: [
      "O ciclo é heteroxeno, necessitando de dois hospedeiros (um vertebrado e um invertebrado). As fêmeas dos flebotomíneos se infectam ao ingerir formas amastigotas, que se transformam em promastigotas em seu sistema digestivo.",
      "Inoculadas em novo hospedeiro, as promastigotas metacíclicas voltam à forma amastigota e se multiplicam, disseminando-se para linfonodos, baço, fígado e medula óssea — estabelecendo infecção sistêmica.",
      "A doença tem padrão evolutivo lento e crônico, com incubação de três meses a anos, dependendo da resposta imunológica do indivíduo.",
    ],
    figura: 2,
  },
  {
    id: "transmissao",
    titulo: "Transmissão",
    paragrafos: [
      "A principal via é a picada de fêmeas de Lu. longipalpis infectadas. Estudos recentes relatam ainda a transmissão vertical (transplacentária) e venérea em cães.",
      "Outra forma é a transfusão sanguínea — por isso, cães doadores devem ser testados antes da doação.",
    ],
  },
  {
    id: "manifestacoes",
    titulo: "Manifestações clínicas",
    paragrafos: [
      "Doença sistêmica e crônica com sinais inespecíficos que variam de animal para animal, conforme a resposta imune. Predomínio de linfócitos TH1 gera resposta protetora (assintomáticos); predomínio de TH2 favorece a progressão da doença.",
      "Sinais possíveis: linfoadenomegalia, anemia, perda de peso, febre, onicogrifose, esplenomegalia, lesões cutâneas, renais, oftálmicas, digestivas, locomotoras e neurológicas.",
      "As manifestações podem ser dermatológicas, oftálmicas, renais, ortopédicas, hematológicas, gastrointestinais, neurológicas e cardíacas.",
    ],
    figura: 4,
  },
  {
    id: "diagnostico",
    titulo: "Diagnóstico",
    paragrafos: [
      "Por causa da sintomatologia inespecífica, o diagnóstico é difícil. As principais formas são: testes sorológicos (RIFI, ELISA e testes rápidos imunocromatográficos), testes parasitológicos (citologia, histologia e cultura) e testes moleculares (PCR qualitativo ou quantitativo).",
      "Recomenda-se ELISA para triagem e RIFI para confirmação. Cães com sinais clínicos devem ser submetidos à triagem sorológica e, se positivos, encaminhados ao teste parasitológico ou molecular para confirmação.",
    ],
    figura: 5,
  },
  {
    id: "tratamento",
    titulo: "Protocolos de tratamento",
    paragrafos: [
      "No Brasil, apenas dois medicamentos são regulamentados para uso veterinário: Milteforan® (miltefosina) e Marbox Leish® (marbofloxacina), ambos leishmanicidas.",
      "O Alopurinol é leishmaniostático, de baixa toxicidade, mas pode levar à formação de urólitos de xantina. A Domperidona é imunomoduladora, auxiliando na redução dos sinais clínicos.",
      "O objetivo do tratamento é controlar a carga parasitária e melhorar a qualidade de vida do animal.",
    ],
    figura: 7,
  },
  {
    id: "prognostico",
    titulo: "Prognóstico",
    paragrafos: [
      "A LVC tem prognóstico reservado devido à ausência de cura e à complexidade do diagnóstico. Em casos graves, a eutanásia pode ser considerada.",
    ],
  },
  {
    id: "acompanhamento",
    titulo: "Acompanhamento",
    paragrafos: [
      "O estado clínico deve ser monitorado periodicamente, com novos PCR para avaliar se a carga parasitária reduziu, se manteve ou aumentou — permitindo ao veterinário avaliar a eficácia do tratamento e a necessidade de novos ciclos.",
      "Também são importantes exames laboratoriais e de imagem para avaliar os sistemas afetados pela doença.",
    ],
    figura: 8,
  },
  {
    id: "controle",
    titulo: "Controle e prevenção",
    paragrafos: [
      "A principal prevenção contra o vetor são inseticidas tópicos repelentes (pipetas, sprays e coleiras).",
      "Para evitar transmissão por transfusão, via venérea e transplacentária, todos os animais envolvidos em doação de sangue e reprodução devem ser testados.",
    ],
  },
];

export const introducao = validarColecao(secaoSchema, secoesIntro, "introducao");
