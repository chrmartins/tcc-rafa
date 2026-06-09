"use client";

import Image from "next/image";
import { Maximize2 } from "lucide-react";
import { useUIStore, type LightboxImage } from "@/stores/use-ui-store";
import { cn } from "@/lib/utils";

interface ZoomImageProps {
  /** Conjunto de imagens da galeria ao abrir o lightbox */
  galeria: LightboxImage[];
  /** Índice desta imagem dentro da galeria */
  indice: number;
  className?: string;
  imgClassName?: string;
  ratio?: string;
  rounded?: string;
}

export function ZoomImage({
  galeria,
  indice,
  className,
  imgClassName,
  ratio = "aspect-[4/3]",
  rounded = "rounded-xl",
}: ZoomImageProps) {
  const abrirLightbox = useUIStore((s) => s.abrirLightbox);
  const img = galeria[indice];

  return (
    <button
      type="button"
      onClick={() => abrirLightbox(galeria, indice)}
      className={cn(
        "group relative block w-full overflow-hidden border border-border bg-[#f3f5f3] cursor-zoom-in",
        ratio,
        rounded,
        className
      )}
      aria-label={`Ampliar: ${img.titulo}`}
    >
      <Image
        src={img.src}
        alt={img.titulo}
        fill
        sizes="(max-width: 768px) 100vw, 33vw"
        className={cn(
          "object-contain transition-transform duration-500 group-hover:scale-[1.03]",
          imgClassName
        )}
      />
      <span className="absolute right-2.5 top-2.5 flex h-8 w-8 items-center justify-center rounded-full bg-white/85 text-foreground opacity-0 shadow-sm backdrop-blur transition-opacity duration-300 group-hover:opacity-100">
        <Maximize2 className="h-4 w-4" />
      </span>
    </button>
  );
}
