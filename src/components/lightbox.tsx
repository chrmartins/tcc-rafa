"use client";

import { useEffect } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useUIStore } from "@/stores/use-ui-store";

export function Lightbox() {
  const { lightbox, fecharLightbox, proximaImagem, imagemAnterior } =
    useUIStore();
  const { aberto, imagens, indice } = lightbox;

  useEffect(() => {
    if (!aberto) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") fecharLightbox();
      if (e.key === "ArrowRight") proximaImagem();
      if (e.key === "ArrowLeft") imagemAnterior();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [aberto, fecharLightbox, proximaImagem, imagemAnterior]);

  if (!aberto || imagens.length === 0) return null;
  const atual = imagens[indice];
  const multiplas = imagens.length > 1;

  return (
    <div
      className="fixed inset-0 z-[60] flex flex-col items-center justify-center bg-[#2c3539]/80 p-4 backdrop-blur-sm sm:p-8"
      onClick={fecharLightbox}
      role="dialog"
      aria-modal="true"
      aria-label={atual.titulo}
    >
      <button
        onClick={fecharLightbox}
        className="absolute right-4 top-4 z-10 rounded-full bg-white/90 p-2 text-foreground shadow-md transition hover:bg-white"
        aria-label="Fechar"
      >
        <X className="h-5 w-5" />
      </button>

      {multiplas && (
        <>
          <button
            onClick={(e) => {
              e.stopPropagation();
              imagemAnterior();
            }}
            className="absolute left-3 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white/90 p-2.5 text-foreground shadow-md transition hover:bg-white sm:left-6"
            aria-label="Imagem anterior"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              proximaImagem();
            }}
            className="absolute right-3 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white/90 p-2.5 text-foreground shadow-md transition hover:bg-white sm:right-6"
            aria-label="Próxima imagem"
          >
            <ChevronRight className="h-6 w-6" />
          </button>
        </>
      )}

      <div
        className="relative flex max-h-[82vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl bg-card shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative flex-1 bg-[#f3f5f3]">
          <div className="relative mx-auto flex max-h-[64vh] w-full items-center justify-center p-4">
            <Image
              src={atual.src}
              alt={atual.titulo}
              width={1200}
              height={1200}
              className="max-h-[60vh] w-auto rounded-lg object-contain"
              priority
            />
          </div>
        </div>
        <div className="border-t border-border bg-card px-6 py-4">
          <div className="flex items-center justify-between gap-4">
            <h3 className="text-base font-semibold text-foreground">
              {atual.titulo}
            </h3>
            {multiplas && (
              <span className="shrink-0 text-xs font-medium text-muted-foreground">
                {indice + 1} / {imagens.length}
              </span>
            )}
          </div>
          {atual.legenda && (
            <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
              {atual.legenda}
            </p>
          )}
          {atual.fonte && (
            <p className="mt-2 text-xs italic text-muted-foreground/80">
              Fonte: {atual.fonte}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
