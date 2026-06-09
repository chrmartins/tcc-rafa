"use client";

import { ArrowDown, CalendarDays, Microscope, HeartPulse } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const stats = [
  { icon: CalendarDays, valor: "~5 anos", label: "de acompanhamento" },
  { icon: Microscope, valor: "15", label: "exames laboratoriais" },
  { icon: HeartPulse, valor: "14", label: "figuras documentadas" },
];

export function Hero() {
  const irPara = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section
      id="inicio"
      className="relative overflow-hidden pt-28 pb-20 sm:pt-36 sm:pb-28"
    >
      {/* Formas pastéis decorativas — sólidas, sem gradiente */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-24 top-10 h-72 w-72 rounded-full bg-mint/30 blur-[2px]" />
        <div className="absolute right-[-6rem] top-24 h-80 w-80 rounded-full bg-blush/30" />
        <div className="absolute bottom-[-4rem] left-1/3 h-64 w-64 rounded-full bg-lavender/25" />
        <div className="absolute right-1/4 top-1/2 h-24 w-24 rounded-full bg-butter/40" />
      </div>

      <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
        <div className="flex justify-center">
          <Badge variant="secondary" className="px-4 py-1.5">
            Universidade Estácio de Sá · Medicina Veterinária
          </Badge>
        </div>

        <h1 className="mt-6 text-4xl font-semibold leading-[1.1] tracking-tight text-foreground sm:text-6xl">
          Leishmaniose
          <br />
          <span className="text-primary">Visceral Canina</span>
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
          Relato de caso de uma cadela da raça Labrador diagnosticada com
          Leishmaniose Visceral Canina, com os sinais clínicos, a conduta
          diagnóstica, o protocolo terapêutico e a evolução do quadro ao longo
          de quase cinco anos.
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button size="lg" onClick={() => irPara("cronologia")}>
            Ver a linha do tempo
            <ArrowDown className="h-4 w-4" />
          </Button>
          <Button
            size="lg"
            variant="outline"
            onClick={() => irPara("sobre")}
          >
            Entender a doença
          </Button>
        </div>

        <div className="mt-10 text-sm text-muted-foreground">
          <span className="font-medium text-foreground">
            Rafaela da Silva Soares
          </span>
          <span className="mx-2 text-border">•</span>
          Orientação: Profª. Margareth Balbi, MV., MSc.
          <span className="mx-2 text-border">•</span>
          Rio de Janeiro, 2026
        </div>

        <div className="mx-auto mt-12 grid max-w-2xl grid-cols-1 gap-4 sm:grid-cols-3">
          {stats.map((s) => (
            <div
              key={s.label}
              className="flex flex-col items-center rounded-2xl border border-border bg-card/70 px-4 py-5"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/12 text-primary">
                <s.icon className="h-5 w-5" />
              </span>
              <span className="mt-3 text-2xl font-semibold text-foreground">
                {s.valor}
              </span>
              <span className="text-xs text-muted-foreground">{s.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
