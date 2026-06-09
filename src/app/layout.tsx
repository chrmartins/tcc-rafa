import type { Metadata } from "next";
import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const sans = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const serif = Fraunces({
  variable: "--font-serif",
  subsets: ["latin"],
  display: "swap",
  axes: ["opsz"],
});

export const metadata: Metadata = {
  title: "Leishmaniose Visceral Canina — Relato de Caso | TCC",
  description:
    "Relato de caso de uma cadela Labrador diagnosticada com Leishmaniose Visceral Canina: sinais clínicos, diagnóstico, protocolo terapêutico e acompanhamento ao longo de quase cinco anos. TCC de Medicina Veterinária, Universidade Estácio de Sá.",
  keywords: [
    "Leishmaniose Visceral Canina",
    "Leishmania infantum",
    "Medicina Veterinária",
    "relato de caso",
    "zoonose",
    "flebotomíneos",
  ],
  authors: [{ name: "Rafaela da Silva Soares" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className={`${sans.variable} ${serif.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
