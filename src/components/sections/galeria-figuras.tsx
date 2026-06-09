"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { Maximize2 } from "lucide-react";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/reveal";
import { figuras, figura11Extra } from "@/data/figuras";
import { useUIStore, type LightboxImage } from "@/stores/use-ui-store";

type Filtro = "todas" | "clinica" | "literatura";

export function GaleriaFiguras() {
  const [filtro, setFiltro] = useState<Filtro>("todas");
  const abrir = useUIStore((s) => s.abrirLightbox);

  // Galeria completa para navegação no lightbox (Figura 11 tem foto extra)
  const galeriaCompleta = useMemo<LightboxImage[]>(
    () =>
      figuras.flatMap((f) => {
        const base: LightboxImage = {
          src: f.src,
          titulo: `Figura ${f.numero}. ${f.titulo}`,
          legenda: f.descricao,
          fonte: f.fonte,
        };
        if (f.numero === 11) {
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
      }),
    []
  );

  const visiveis = figuras.filter((f) =>
    filtro === "todas" ? true : f.tipo === filtro
  );

  const indiceNaGaleria = (numero: number) =>
    galeriaCompleta.findIndex((g) => g.titulo.startsWith(`Figura ${numero}.`));

  return (
    <section id="figuras" className="scroll-mt-20 bg-secondary/40 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <SectionHeading
            eyebrow="Documentação visual"
            title="Figuras do estudo"
            description="As 14 figuras do trabalho — diagramas e tabelas da literatura e os registros clínicos da paciente. Clique para ampliar."
          />
        </Reveal>

        <Reveal className="mt-8 flex justify-center">
          <Tabs
            value={filtro}
            onValueChange={(v) => setFiltro(v as Filtro)}
          >
            <TabsList>
              <TabsTrigger value="todas">Todas</TabsTrigger>
              <TabsTrigger value="clinica">Registros clínicos</TabsTrigger>
              <TabsTrigger value="literatura">Da literatura</TabsTrigger>
            </TabsList>
          </Tabs>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visiveis.map((f, i) => (
            <Reveal key={f.numero} delay={Math.min(i * 40, 240)}>
              <figure className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card">
                <button
                  type="button"
                  onClick={() =>
                    abrir(galeriaCompleta, indiceNaGaleria(f.numero))
                  }
                  className="relative aspect-[4/3] w-full overflow-hidden bg-[#f3f5f3] cursor-zoom-in"
                  aria-label={`Ampliar Figura ${f.numero}`}
                >
                  <Image
                    src={f.src}
                    alt={`Figura ${f.numero}. ${f.titulo}`}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-contain p-2 transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                  <span className="absolute right-2.5 top-2.5 flex h-8 w-8 items-center justify-center rounded-full bg-white/85 text-foreground opacity-0 shadow-sm backdrop-blur transition-opacity group-hover:opacity-100">
                    <Maximize2 className="h-4 w-4" />
                  </span>
                </button>
                <figcaption className="flex flex-1 flex-col p-5">
                  <div className="flex items-center gap-2">
                    <Badge variant={f.tipo === "clinica" ? "accent" : "sky"}>
                      Figura {f.numero}
                    </Badge>
                    <span className="text-[11px] uppercase tracking-wide text-muted-foreground">
                      {f.tipo === "clinica" ? "Arquivo pessoal" : "Literatura"}
                    </span>
                  </div>
                  <h3 className="mt-3 text-base font-semibold leading-snug text-foreground">
                    {f.titulo}
                  </h3>
                  <p className="mt-1.5 flex-1 text-sm leading-relaxed text-muted-foreground">
                    {f.descricao}
                  </p>
                  <p className="mt-3 text-xs italic text-muted-foreground/80">
                    Fonte: {f.fonte}
                  </p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
