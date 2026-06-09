import { anexoSchema, validarColecao, type Anexo } from "@/lib/schemas";

/**
 * Anexos do TCC — laudos e exames laboratoriais da paciente, em ordem cronológica.
 * Cada anexo corresponde a um exame citado no Relato de Caso.
 */
const dados: Anexo[] = [
  {
    id: "anexo-01",
    titulo: "Anexo 1 — Hemograma",
    descricao:
      "Hemograma de check-up no diagnóstico. Monocitopenia (107/µL) e hiperproteinemia (proteína plasmática 10,0 g/dL).",
    data: "30/12/2020",
    src: "/anexos/anexo-01.png",
    tipo: "hemograma",
  },
  {
    id: "anexo-02",
    titulo: "Anexo 2 — Bioquímica (ureia e creatinina)",
    descricao: "Função renal sem alterações no diagnóstico.",
    data: "30/12/2020",
    src: "/anexos/anexo-02.png",
    tipo: "bioquimica",
  },
  {
    id: "anexo-03",
    titulo: "Anexo 3 — Hemograma",
    descricao: "Eritrograma e leucograma sem alterações.",
    data: "06/06/2023",
    src: "/anexos/anexo-03.png",
    tipo: "hemograma",
  },
  {
    id: "anexo-04",
    titulo: "Anexo 4 — Bioquímica hepática",
    descricao:
      "ALT elevada (121,8 U/L) e fosfatase alcalina elevada (256,7 U/L) — primeiros sinais de comprometimento hepático.",
    data: "06/06/2023",
    src: "/anexos/anexo-04.png",
    tipo: "bioquimica",
  },
  {
    id: "anexo-05",
    titulo: "Anexo 5 — Radiografia abdominal",
    descricao: "Laudo radiográfico abdominal sem alterações.",
    data: "06/06/2023",
    src: "/anexos/anexo-05.png",
    tipo: "imagem",
  },
  {
    id: "anexo-06",
    titulo: "Anexo 6 — Ultrassonografia abdominal",
    descricao:
      "Fígado com ecogenicidade diminuída (processo inflamatório), gastrite (parede de 0,63 cm) e conteúdo gasoso.",
    data: "06/06/2023",
    src: "/anexos/anexo-06.png",
    tipo: "imagem",
  },
  {
    id: "anexo-07",
    titulo: "Anexo 7 — Citologia (PAAF)",
    descricao:
      "Laudo citopatológico do edema dos jarretes: artropatia inflamatória, provável artrite infecciosa.",
    data: "08/05/2024",
    src: "/anexos/anexo-07.png",
    tipo: "citologia",
  },
  {
    id: "anexo-08",
    titulo: "Anexo 8 — Hemograma",
    descricao: "Agregados plaquetários e hiperproteinemia (9,0 g/dL).",
    data: "08/05/2024",
    src: "/anexos/anexo-08.png",
    tipo: "hemograma",
  },
  {
    id: "anexo-09",
    titulo: "Anexo 9 — Bioquímica",
    descricao:
      "ALT 219,5 U/L, fosfatase alcalina 207,4 U/L e proteínas totais 7,8 g/dL — todas elevadas.",
    data: "08/05/2024",
    src: "/anexos/anexo-09.png",
    tipo: "bioquimica",
  },
  {
    id: "anexo-10",
    titulo: "Anexo 10 — Hemograma",
    descricao: "Hiperproteinemia (9,0 g/dL).",
    data: "04/11/2024",
    src: "/anexos/anexo-10.png",
    tipo: "hemograma",
  },
  {
    id: "anexo-11",
    titulo: "Anexo 11 — Bioquímica",
    descricao:
      "ALT 244,1 UI/L, fosfatase alcalina 271,9 UI/L, proteínas totais 8,1 g/dL e globulina 5,2 g/dL.",
    data: "04/11/2024",
    src: "/anexos/anexo-11.png",
    tipo: "bioquimica",
  },
  {
    id: "anexo-12",
    titulo: "Anexo 12 — PCR RT quantitativo (medula óssea)",
    descricao:
      "Carga parasitária elevada: 920.431 cópias de DNA de Leishmania infantum por µL.",
    data: "07/11/2024",
    src: "/anexos/anexo-12.png",
    tipo: "pcr",
  },
  {
    id: "anexo-13",
    titulo: "Anexo 13 — PCR pós-tratamento",
    descricao:
      "Carga parasitária NÃO detectada na medula óssea após o ciclo de Milteforan®.",
    data: "19/12/2024",
    src: "/anexos/anexo-13.png",
    tipo: "pcr",
  },
  {
    id: "anexo-14",
    titulo: "Anexo 14 — Hemograma",
    descricao:
      "Anisocitose discreta, monocitopenia, agregados plaquetários e hiperproteinemia (9,8 g/dL).",
    data: "09/12/2025",
    src: "/anexos/anexo-14.png",
    tipo: "hemograma",
  },
  {
    id: "anexo-15",
    titulo: "Anexo 15 — Bioquímica",
    descricao:
      "ALT 273,7 UI/L, fosfatase alcalina 390,9 UI/L e proteínas totais 7,6 g/dL — alterações hepáticas.",
    data: "09/12/2025",
    src: "/anexos/anexo-15.png",
    tipo: "bioquimica",
  },
];

export const anexos = validarColecao(anexoSchema, dados, "anexos");

export function getAnexo(id: string) {
  return anexos.find((a) => a.id === id);
}
