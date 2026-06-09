import { SiteHeader } from "@/components/site-header";
import { Lightbox } from "@/components/lightbox";
import { Hero } from "@/components/sections/hero";
import { Resumo } from "@/components/sections/resumo";
import { SobreDoenca } from "@/components/sections/sobre-doenca";
import { Metodologia } from "@/components/sections/metodologia";
import { Cronologia } from "@/components/sections/cronologia";
import { GaleriaFiguras } from "@/components/sections/galeria-figuras";
import { GaleriaAnexos } from "@/components/sections/galeria-anexos";
import { Discussao } from "@/components/sections/discussao";
import { Referencias } from "@/components/sections/referencias";
import { SiteFooter } from "@/components/sections/site-footer";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <Resumo />
        <SobreDoenca />
        <Metodologia />
        <Cronologia />
        <GaleriaFiguras />
        <GaleriaAnexos />
        <Discussao />
        <Referencias />
      </main>
      <SiteFooter />
      <Lightbox />
    </>
  );
}
