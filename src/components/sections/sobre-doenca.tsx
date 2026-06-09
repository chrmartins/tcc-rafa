"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/reveal";
import { ZoomImage } from "@/components/zoom-image";
import { introducao } from "@/data/conteudo";
import { getFigura } from "@/data/figuras";
import type { LightboxImage } from "@/stores/use-ui-store";

export function SobreDoenca() {
  return (
    <section id="sobre" className="scroll-mt-20 py-20 sm:py-28">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <Reveal>
          <SectionHeading
            eyebrow="Fundamentação teórica"
            title="Entendendo a doença"
            description="A Leishmaniose Visceral Canina (LVC), ou Calazar, é uma zoonose causada pelo protozoário Leishmania infantum, transmitido pela fêmea do flebotomíneo. É uma doença crônica e sistêmica cujo diagnóstico é desafiador."
          />
        </Reveal>

        <Reveal className="mt-12">
          <Accordion
            type="single"
            collapsible
            defaultValue="epidemiologia"
            className="space-y-3"
          >
            {introducao.map((secao) => {
              const figura = secao.figura ? getFigura(secao.figura) : undefined;
              const galeria: LightboxImage[] = figura
                ? [
                    {
                      src: figura.src,
                      titulo: `Figura ${figura.numero}. ${figura.titulo}`,
                      legenda: figura.descricao,
                      fonte: figura.fonte,
                    },
                  ]
                : [];

              return (
                <AccordionItem key={secao.id} value={secao.id}>
                  <AccordionTrigger>
                    <span className="flex items-center gap-3">
                      {secao.titulo}
                      {figura && (
                        <Badge variant="mint" className="hidden sm:inline-flex">
                          Figura {figura.numero}
                        </Badge>
                      )}
                    </span>
                  </AccordionTrigger>
                  <AccordionContent>
                    <div className="grid gap-6 md:grid-cols-[1fr_auto] md:items-start">
                      <div className="space-y-3">
                        {secao.paragrafos.map((p, i) => (
                          <p key={i}>{p}</p>
                        ))}
                      </div>
                      {figura && (
                        <figure className="w-full md:w-64 shrink-0">
                          <ZoomImage galeria={galeria} indice={0} />
                          <figcaption className="mt-2 text-xs text-muted-foreground">
                            Figura {figura.numero} — {figura.titulo}
                          </figcaption>
                        </figure>
                      )}
                    </div>
                  </AccordionContent>
                </AccordionItem>
              );
            })}
          </Accordion>
        </Reveal>
      </div>
    </section>
  );
}
