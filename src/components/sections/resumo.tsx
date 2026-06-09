import { Reveal } from "@/components/reveal";
import { Badge } from "@/components/ui/badge";

const palavrasChave = ["Flebotomíneos", "Doença", "Zoonose", "Controle"];

export function Resumo() {
  return (
    <section className="border-y border-border bg-card">
      <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 sm:py-20">
        <Reveal>
          <div className="flex flex-col items-center text-center">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              Resumo
            </span>
            <p className="mt-5 text-lg leading-relaxed text-foreground sm:text-xl">
              A Leishmaniose Visceral Canina é uma doença infecciosa de caráter
              zoonótico causada pelo protozoário{" "}
              <em className="text-primary not-italic">Leishmania infantum</em>,
              transmitido pela fêmea do flebotomíneo durante o repasto
              sanguíneo. Crônica e sistêmica, pode acometer diversos sistemas do
              organismo, o que torna o diagnóstico difícil e, muitas vezes,
              despercebido. O objetivo do tratamento é o controle da carga
              parasitária e uma melhor qualidade de vida para o animal.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
              <span className="text-xs font-medium text-muted-foreground">
                Palavras-chave:
              </span>
              {palavrasChave.map((p) => (
                <Badge key={p} variant="secondary">
                  {p}
                </Badge>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
