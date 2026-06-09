import { Stethoscope, GraduationCap } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-secondary/40">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/12 text-primary">
                <Stethoscope className="h-5 w-5" />
              </span>
              <span className="text-sm font-semibold text-foreground">
                Leishmaniose Visceral Canina
              </span>
            </div>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-muted-foreground">
              Trabalho de Conclusão de Curso em Medicina Veterinária — um relato
              de caso sobre o diagnóstico, tratamento e acompanhamento da
              Leishmaniose Visceral Canina ao longo de quase cinco anos.
            </p>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-foreground">
              Autoria
            </h4>
            <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
              <li>Rafaela da Silva Soares</li>
              <li>Orientadora: Profª. Margareth Balbi, MV., MSc.</li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-foreground">
              Instituição
            </h4>
            <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
              <li className="flex items-center gap-2">
                <GraduationCap className="h-4 w-4 text-primary" />
                Universidade Estácio de Sá
              </li>
              <li>UNESA — Vargem Pequena</li>
              <li>Rio de Janeiro · 2026</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row">
          <p>
            © 2026 · Conteúdo acadêmico baseado no TCC apresentado à
            Universidade Estácio de Sá.
          </p>
          <p>
            Banca: Margareth Balbi · Fernando Elísio Amaral Torres · Ana Paula
            Loureiro de Almeida
          </p>
        </div>
      </div>
    </footer>
  );
}
