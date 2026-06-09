import { create } from "zustand";

export interface LightboxImage {
  src: string;
  titulo: string;
  legenda?: string;
  fonte?: string;
}

interface UIState {
  /** Lightbox global de imagens (figuras e anexos) */
  lightbox: {
    aberto: boolean;
    imagens: LightboxImage[];
    indice: number;
  };
  abrirLightbox: (imagens: LightboxImage[], indice?: number) => void;
  fecharLightbox: () => void;
  proximaImagem: () => void;
  imagemAnterior: () => void;

  /** Seção ativa para destaque na navegação */
  secaoAtiva: string;
  setSecaoAtiva: (id: string) => void;

  /** Menu mobile */
  menuAberto: boolean;
  setMenuAberto: (aberto: boolean) => void;
}

export const useUIStore = create<UIState>((set) => ({
  lightbox: { aberto: false, imagens: [], indice: 0 },
  abrirLightbox: (imagens, indice = 0) =>
    set({ lightbox: { aberto: true, imagens, indice } }),
  fecharLightbox: () =>
    set((s) => ({ lightbox: { ...s.lightbox, aberto: false } })),
  proximaImagem: () =>
    set((s) => ({
      lightbox: {
        ...s.lightbox,
        indice: (s.lightbox.indice + 1) % s.lightbox.imagens.length,
      },
    })),
  imagemAnterior: () =>
    set((s) => ({
      lightbox: {
        ...s.lightbox,
        indice:
          (s.lightbox.indice - 1 + s.lightbox.imagens.length) %
          s.lightbox.imagens.length,
      },
    })),

  secaoAtiva: "inicio",
  setSecaoAtiva: (id) => set({ secaoAtiva: id }),

  menuAberto: false,
  setMenuAberto: (menuAberto) => set({ menuAberto }),
}));
