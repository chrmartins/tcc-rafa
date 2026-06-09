"use client";

import {
  Stethoscope,
  Pill,
  AlertTriangle,
  FlaskConical,
  Syringe,
  CheckCircle2,
  FileText,
  Dog,
} from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/reveal";
import { ZoomImage } from "@/components/zoom-image";
import { timeline } from "@/data/timeline";
import { getFigura } from "@/data/figuras";
import { getAnexo } from "@/data/anexos";
import { figura11Extra } from "@/data/figuras";
import { useUIStore, type LightboxImage } from "@/stores/use-ui-store";
import type { TimelineEvent } from "@/lib/schemas";

const marcoConfig: Record<
  TimelineEvent["marco"],
  { label: string; icon: typeof Pill; dot: string; chip: string; ring: string }
> = {
  diagnostico: {
    label: "Diagnóstico",
    icon: Stethoscope,
    dot: "bg-sky text-[#3e6b86]",
    chip: "bg-sky/25 text-[#3e6b86]",
    ring: "ring-sky/40",
  },
  tratamento: {
    label: "Tratamento",
    icon: Pill,
    dot: "bg-mint text-[#3f7d6e]",
    chip: "bg-mint/25 text-[#3f7d6e]",
    ring: "ring-mint/40",
  },
  recidiva: {
    label: "Sinal clínico / recidiva",
    icon: AlertTriangle,
    dot: "bg-coral text-white",
    chip: "bg-coral/20 text-[#a4584a]",
    ring: "ring-coral/40",
  },
  exame: {
    label: "Exame",
    icon: FlaskConical,
    dot: "bg-lavender text-[#5b4f80]",
    chip: "bg-lavender/25 text-[#5b4f80]",
    ring: "ring-lavender/40",
  },
  vacina: {
    label: "Vacina",
    icon: Syringe,
    dot: "bg-butter text-[#8a7126]",
    chip: "bg-butter/40 text-[#8a7126]",
    ring: "ring-butter/50",
  },
  sucesso: {
    label: "Marco de sucesso",
    icon: CheckCircle2,
    dot: "bg-primary text-white",
    chip: "bg-primary/15 text-primary",
    ring: "ring-primary/50",
  },
};

function AnexoChip({ id }: { id: string }) {
  const abrir = useUIStore((s) => s.abrirLightbox);
  const anexo = getAnexo(id);
  if (!anexo) return null;
  const galeria: LightboxImage[] = [
    {
      src: anexo.src,
      titulo: anexo.titulo,
      legenda: anexo.descricao,
      fonte: `Anexo do TCC · ${anexo.data}`,
    },
  ];
  return (
    <button
      type="button"
      onClick={() => abrir(galeria, 0)}
      className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-2.5 py-1 text-xs font-medium text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary cursor-pointer"
    >
      <FileText className="h-3.5 w-3.5" />
      {anexo.titulo.replace(" — ", ": ").replace("Anexo ", "Anexo ")}
    </button>
  );
}

function EventoCard({ ev, index }: { ev: TimelineEvent; index: number }) {
  const cfg = marcoConfig[ev.marco];
  const Icon = cfg.icon;
  const destaque = ev.marco === "sucesso";

  // Galeria de figuras do evento (Figura 11 inclui foto extra do edema)
  const figurasGaleria: LightboxImage[] = (ev.figuras ?? []).flatMap((n) => {
    const f = getFigura(n);
    if (!f) return [];
    const base: LightboxImage = {
      src: f.src,
      titulo: `Figura ${f.numero}. ${f.titulo}`,
      legenda: f.descricao,
      fonte: f.fonte,
    };
    if (n === 11) {
      return [
        base,
        {
          src: figura11Extra,
          titulo: "Figura 11. Edema nos jarretes (segunda vista)",
          legenda: f.descricao,
          fonte: f.fonte,
        },
      ];
    }
    return [base];
  });

  return (
    <Reveal delay={Math.min(index * 40, 200)}>
      <div className="relative pl-14 sm:pl-20">
        {/* Marcador */}
        <span
          className={`absolute left-2 sm:left-5 top-1 flex h-9 w-9 items-center justify-center rounded-full ${cfg.dot} shadow-sm ring-4 ring-background`}
        >
          <Icon className="h-4 w-4" />
        </span>

        <div
          className={`rounded-2xl border bg-card p-5 transition-shadow hover:shadow-md sm:p-6 ${
            destaque
              ? "border-primary/40 ring-1 ring-primary/30"
              : "border-border"
          }`}
        >
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${cfg.chip}`}
            >
              {cfg.label}
            </span>
            <span className="text-xs font-medium text-muted-foreground">
              {ev.data}
            </span>
          </div>

          <h3 className="mt-3 text-lg font-semibold text-foreground sm:text-xl">
            {ev.titulo}
          </h3>
          <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
            {ev.resumo}
          </p>

          <ul className="mt-4 space-y-2">
            {ev.detalhes.map((d, i) => (
              <li key={i} className="flex gap-2.5 text-sm text-foreground/80">
                <span
                  className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${cfg.dot}`}
                />
                <span className="leading-relaxed">{d}</span>
              </li>
            ))}
          </ul>

          {figurasGaleria.length > 0 && (
            <div className="mt-5 flex flex-wrap gap-3">
              {figurasGaleria.map((_, i) => (
                <div key={i} className="w-28 sm:w-32">
                  <ZoomImage
                    galeria={figurasGaleria}
                    indice={i}
                    ratio="aspect-square"
                    rounded="rounded-lg"
                  />
                </div>
              ))}
            </div>
          )}

          {ev.anexos && ev.anexos.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-2">
              {ev.anexos.map((id) => (
                <AnexoChip key={id} id={id} />
              ))}
            </div>
          )}
        </div>
      </div>
    </Reveal>
  );
}

export function Cronologia() {
  return (
    <section id="cronologia" className="scroll-mt-20 py-20 sm:py-28">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <Reveal>
          <SectionHeading
            eyebrow="Relato de caso · ordem cronológica"
            title="A jornada da paciente"
            description="Acompanhe, em ordem cronológica, cada etapa do diagnóstico, tratamento e evolução clínica ao longo de quase cinco anos."
          />
        </Reveal>

        {/* Cartão da paciente */}
        <Reveal className="mt-12">
          <div className="flex flex-col gap-4 rounded-2xl border border-border bg-secondary/40 p-6 sm:flex-row sm:items-center">
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-primary/12 text-primary">
              <Dog className="h-7 w-7" />
            </span>
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-foreground">
                Madona — a paciente
              </h3>
              <p className="text-sm text-muted-foreground">
                Cadela, raça Labrador, fêmea. Diagnosticada assintomática em
                dezembro de 2020 e acompanhada por quase cinco anos no Rio de
                Janeiro.
              </p>
            </div>
            <div className="grid grid-cols-3 gap-3 sm:flex sm:gap-5">
              {[
                { v: "2020", l: "diagnóstico" },
                { v: "2024", l: "negativação" },
                { v: "920k", l: "cópias DNA/µL" },
              ].map((s) => (
                <div key={s.l} className="text-center">
                  <div className="text-base font-semibold text-foreground">
                    {s.v}
                  </div>
                  <div className="text-[11px] text-muted-foreground">{s.l}</div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Legenda */}
        <Reveal className="mt-8">
          <div className="flex flex-wrap justify-center gap-2.5">
            {Object.values(marcoConfig).map((c) => (
              <span
                key={c.label}
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium ${c.chip}`}
              >
                <c.icon className="h-3.5 w-3.5" />
                {c.label}
              </span>
            ))}
          </div>
        </Reveal>

        {/* Linha do tempo */}
        <div className="relative mt-12">
          <span className="absolute left-[1.6rem] sm:left-[2.35rem] top-2 bottom-2 w-px bg-border" />
          <div className="space-y-6">
            {timeline.map((ev, i) => {
              const primeiroDoAno =
                i === 0 || timeline[i - 1].ano !== ev.ano;
              return (
                <div key={ev.id}>
                  {primeiroDoAno && (
                    <div className="relative mb-4 pl-14 sm:pl-20">
                      <span className="absolute left-2 sm:left-5 top-0 flex h-9 w-9 items-center justify-center rounded-full bg-foreground text-xs font-bold text-background ring-4 ring-background">
                        {String(ev.ano).slice(2)}
                      </span>
                      <span className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                        {ev.ano}
                      </span>
                    </div>
                  )}
                  <EventoCard ev={ev} index={i} />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
