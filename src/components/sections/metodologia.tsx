import { BookOpen, FileSearch, ShieldCheck, ClipboardList } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/reveal";

const itens = [
  {
    icon: FileSearch,
    titulo: "Revisão de literatura",
    texto:
      "Busca ampla em PubMed, Google Acadêmico, Biblioteca Digital e livros acadêmicos sobre Leishmaniose, diagnóstico, tratamento e punção de medula.",
  },
  {
    icon: ClipboardList,
    titulo: "Relato de caso",
    texto:
      "Estudo de uma cadela, fêmea, diagnosticada com LVC, cuja carga parasitária na medula foi negativada após o tratamento.",
  },
  {
    icon: ShieldCheck,
    titulo: "Consentimento",
    texto:
      "O tutor e o veterinário responsável autorizaram o uso dos dados, conforme Termo de Consentimento Livre e Esclarecido.",
  },
  {
    icon: BookOpen,
    titulo: "Análise comparativa",
    texto:
      "Os exames, histórico, anamnese e acompanhamento foram comparados à literatura, discutindo alternativas terapêuticas.",
  },
];

export function Metodologia() {
  return (
    <section
      id="metodologia"
      className="scroll-mt-20 bg-secondary/40 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <Reveal>
          <SectionHeading
            eyebrow="Como o estudo foi conduzido"
            title="Metodologia"
            description="Um relato de caso fundamentado em revisão de literatura, seguindo as normas da ABNT."
          />
        </Reveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2">
          {itens.map((item, i) => (
            <Reveal key={item.titulo} delay={i * 80}>
              <div className="flex h-full gap-4 rounded-2xl border border-border bg-card p-6">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/12 text-primary">
                  <item.icon className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="text-lg font-semibold text-foreground">
                    {item.titulo}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                    {item.texto}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
