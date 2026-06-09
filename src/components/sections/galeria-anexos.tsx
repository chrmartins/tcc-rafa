"use client";

import { useMemo } from "react";
import Image from "next/image";
import {
  Droplet,
  FlaskConical,
  ScanLine,
  Microscope,
  Dna,
  Maximize2,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/reveal";
import { anexos } from "@/data/anexos";
import { useUIStore, type LightboxImage } from "@/stores/use-ui-store";
import type { Anexo } from "@/lib/schemas";

const tipoMeta: Record<
  Anexo["tipo"],
  { label: string; icon: typeof Droplet; variant: "mint" | "sky" | "lavender" | "accent" | "butter" }
> = {
  hemograma: { label: "Hemograma", icon: Droplet, variant: "accent" },
  bioquimica: { label: "Bioquímica", icon: FlaskConical, variant: "sky" },
  imagem: { label: "Imagem", icon: ScanLine, variant: "lavender" },
  citologia: { label: "Citologia", icon: Microscope, variant: "butter" },
  pcr: { label: "PCR", icon: Dna, variant: "mint" },
  documento: { label: "Documento", icon: ScanLine, variant: "lavender" },
};

export function GaleriaAnexos() {
  const abrir = useUIStore((s) => s.abrirLightbox);

  const galeria = useMemo<LightboxImage[]>(
    () =>
      anexos.map((a) => ({
        src: a.src,
        titulo: a.titulo,
        legenda: a.descricao,
        fonte: `Anexo do TCC · ${a.data}`,
      })),
    []
  );

  return (
    <section id="anexos" className="scroll-mt-20 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <SectionHeading
            eyebrow="Anexos · exames laboratoriais"
            title="Os exames da paciente"
            description="Os 15 laudos que documentam a evolução do caso — do hemograma inicial ao PCR de medula óssea que confirmou a negativação da carga parasitária. Clique para ler cada laudo."
          />
        </Reveal>

        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {anexos.map((a, i) => {
            const meta = tipoMeta[a.tipo];
            const Icon = meta.icon;
            return (
              <Reveal key={a.id} delay={Math.min(i * 30, 240)}>
                <button
                  type="button"
                  onClick={() => abrir(galeria, i)}
                  className="group flex h-full w-full flex-col overflow-hidden rounded-2xl border border-border bg-card text-left transition-shadow hover:shadow-md cursor-zoom-in"
                >
                  <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#f3f5f3]">
                    <Image
                      src={a.src}
                      alt={a.titulo}
                      fill
                      sizes="(max-width: 768px) 50vw, 20vw"
                      className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                    <span className="absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded-full bg-white/85 text-foreground opacity-0 shadow-sm backdrop-blur transition-opacity group-hover:opacity-100">
                      <Maximize2 className="h-3.5 w-3.5" />
                    </span>
                    <span className="absolute left-2 top-2">
                      <Badge variant={meta.variant}>
                        <Icon className="h-3 w-3" />
                        {meta.label}
                      </Badge>
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-3.5">
                    <span className="text-xs font-medium text-muted-foreground">
                      {a.data}
                    </span>
                    <h3 className="mt-1 text-sm font-semibold leading-snug text-foreground">
                      {a.titulo.split(" — ")[1] ?? a.titulo}
                    </h3>
                    <p className="mt-1.5 line-clamp-3 text-xs leading-relaxed text-muted-foreground">
                      {a.descricao}
                    </p>
                  </div>
                </button>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
