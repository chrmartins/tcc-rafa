"use client";

import { useState } from "react";
import { BookMarked, ChevronDown } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/reveal";
import { Button } from "@/components/ui/button";
import { referencias } from "@/data/referencias";

export function Referencias() {
  const [expandido, setExpandido] = useState(false);
  const visiveis = expandido ? referencias : referencias.slice(0, 8);

  return (
    <section id="referencias" className="scroll-mt-20 py-20 sm:py-28">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <Reveal>
          <SectionHeading
            eyebrow="Embasamento científico"
            title="Referências bibliográficas"
            description={`${referencias.length} fontes consultadas, segundo as normas da ABNT.`}
          />
        </Reveal>

        <Reveal className="mt-12">
          <ol className="space-y-3">
            {visiveis.map((ref, i) => (
              <li
                key={i}
                className="flex gap-3.5 rounded-xl border border-border bg-card p-4 text-sm leading-relaxed text-muted-foreground"
              >
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-primary/12 text-xs font-semibold text-primary">
                  {i + 1}
                </span>
                <span>{ref}</span>
              </li>
            ))}
          </ol>

          {referencias.length > 8 && (
            <div className="mt-6 flex justify-center">
              <Button
                variant="outline"
                onClick={() => setExpandido(!expandido)}
              >
                <BookMarked className="h-4 w-4" />
                {expandido
                  ? "Mostrar menos"
                  : `Ver todas as ${referencias.length} referências`}
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${
                    expandido ? "rotate-180" : ""
                  }`}
                />
              </Button>
            </div>
          )}
        </Reveal>
      </div>
    </section>
  );
}
