import { Quote, Lightbulb } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/reveal";

const pontos = [
  {
    titulo: "Diagnóstico sem confirmação molecular",
    texto:
      "O tratamento foi iniciado apenas com o teste imunocromatográfico positivo e exames laboratoriais, sem o PCR confirmatório — o que diverge das diretrizes que recomendam confirmação por teste molecular ou parasitológico.",
  },
  {
    titulo: "Assintomática, porém reservatório",
    texto:
      "Mesmo sem sinais clínicos no diagnóstico, a paciente poderia atuar como fonte de infecção para vetores, justificando o uso da coleira repelente adotada após o diagnóstico.",
  },
  {
    titulo: "Protocolo terapêutico alinhado à literatura",
    texto:
      "Miltefosina, Alopurinol e Domperidona — leishmanicida, leishmaniostático e imunomodulador — corroboram a abordagem descrita por Pimenta (2022) e Gomes (2024).",
  },
  {
    titulo: "Vacina Leishtec® suspensa",
    texto:
      "A vacina utilizada em 2020 teve sua autorização suspensa pelo MAPA em 2023 por apresentar baixa eficácia.",
  },
  {
    titulo: "Ausência de acompanhamento periódico",
    texto:
      "A falta de monitoramento a cada 3–6 meses (hemograma, bioquímica, PCR e ultrassom) contribuiu para a evolução clínica e as recidivas observadas ao longo dos anos.",
  },
  {
    titulo: "Comprometimento hepático e articular",
    texto:
      "O aumento persistente de ALT e fosfatase alcalina, somado às alterações ultrassonográficas, indicou inflamação hepática; o edema bilateral nos jarretes foi associado a artrite infecciosa.",
  },
  {
    titulo: "Marbofloxacina e imunoterapia",
    texto:
      "Diante das recidivas, a Marbofloxacina (leishmanicida regulamentada) foi incluída, complementada pela imunoterapia personalizada Devax® como terapia adjuvante.",
  },
  {
    titulo: "PCR de medula como desfecho",
    texto:
      "O PCR RT quantitativo revelou carga parasitária elevada; após novo ciclo de Miltefosina, o exame pós-tratamento evidenciou resposta satisfatória, corroborando o Brasileish (2025).",
  },
];

export function Discussao() {
  return (
    <section
      id="discussao"
      className="scroll-mt-20 bg-secondary/40 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <Reveal>
          <SectionHeading
            eyebrow="Análise crítica"
            title="Discussão"
            description="Comparação entre a conduta adotada no caso e a literatura científica, destacando convergências e divergências."
          />
        </Reveal>

        <div className="mt-12 grid gap-4 sm:grid-cols-2">
          {pontos.map((p, i) => (
            <Reveal key={p.titulo} delay={Math.min(i * 60, 300)}>
              <div className="flex h-full gap-3.5 rounded-2xl border border-border bg-card p-5">
                <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-primary/12 text-xs font-bold text-primary">
                  {i + 1}
                </span>
                <div>
                  <h3 className="text-base font-semibold text-foreground">
                    {p.titulo}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                    {p.texto}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Considerações finais */}
        <Reveal className="mt-12">
          <div className="rounded-3xl border border-primary/30 bg-primary/8 p-8 sm:p-10">
            <div className="flex items-center gap-2 text-primary">
              <Lightbulb className="h-5 w-5" />
              <span className="text-xs font-semibold uppercase tracking-[0.2em]">
                Considerações finais
              </span>
            </div>
            <p className="mt-4 text-lg leading-relaxed text-foreground">
              O diagnóstico da Leishmaniose Visceral Canina ainda é um grande
              desafio na prática clínica, pois seus sinais inespecíficos podem
              ser confundidos com diversas doenças. A eficácia do tratamento
              depende, sobretudo, de um{" "}
              <strong className="font-semibold text-primary">
                acompanhamento pré e pós-tratamento
              </strong>{" "}
              consistente, que permita identificar recidivas e avaliar a
              resposta terapêutica. O custo elevado do tratamento, contudo, leva
              muitos tutores a optar pela eutanásia.
            </p>
            <div className="mt-6 flex items-start gap-3 border-t border-primary/20 pt-6">
              <Quote className="h-5 w-5 shrink-0 text-primary/60" />
              <p className="text-sm italic leading-relaxed text-muted-foreground">
                A realização de testes diante da mínima suspeita e o manejo
                correto após o diagnóstico são essenciais para evitar recidivas
                e a piora do quadro clínico — e para reduzir a manutenção de
                reservatórios da doença.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
