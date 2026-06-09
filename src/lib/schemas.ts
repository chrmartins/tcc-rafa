import { z } from "zod";

/**
 * Schemas Zod que validam os dados estruturados extraídos do TCC.
 * Cada coleção de dados é validada em tempo de carregamento (ver src/data/*),
 * garantindo que figuras, anexos e eventos da linha do tempo estejam íntegros.
 */

export const figuraSchema = z.object({
  numero: z.number().int().positive(),
  titulo: z.string().min(1),
  descricao: z.string().min(1),
  fonte: z.string().min(1),
  src: z.string().min(1),
  /** "clinica" = arquivo pessoal da paciente; "literatura" = diagrama/tabela de referência */
  tipo: z.enum(["clinica", "literatura"]),
  categoria: z.enum([
    "etiologia",
    "ciclo",
    "imunologia",
    "diagnostico",
    "tratamento",
    "acompanhamento",
    "caso",
  ]),
});
export type Figura = z.infer<typeof figuraSchema>;

export const anexoSchema = z.object({
  id: z.string().min(1),
  titulo: z.string().min(1),
  descricao: z.string().min(1),
  data: z.string().min(1),
  src: z.string().min(1),
  tipo: z.enum([
    "hemograma",
    "bioquimica",
    "imagem",
    "citologia",
    "pcr",
    "documento",
  ]),
});
export type Anexo = z.infer<typeof anexoSchema>;

export const timelineEventSchema = z.object({
  id: z.string().min(1),
  data: z.string().min(1),
  dataISO: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  ano: z.number().int(),
  titulo: z.string().min(1),
  resumo: z.string().min(1),
  detalhes: z.array(z.string().min(1)),
  /** marco define o tom visual: diagnostico, tratamento, recidiva, exame, sucesso */
  marco: z.enum([
    "diagnostico",
    "tratamento",
    "recidiva",
    "exame",
    "vacina",
    "sucesso",
  ]),
  figuras: z.array(z.number().int()).optional(),
  anexos: z.array(z.string()).optional(),
});
export type TimelineEvent = z.infer<typeof timelineEventSchema>;

export const secaoSchema = z.object({
  id: z.string().min(1),
  titulo: z.string().min(1),
  paragrafos: z.array(z.string().min(1)),
  figura: z.number().int().optional(),
});
export type Secao = z.infer<typeof secaoSchema>;

/** Valida uma coleção, lançando erro descritivo caso algo esteja inconsistente. */
export function validarColecao<T>(
  schema: z.ZodType<T>,
  itens: unknown[],
  nome: string
): T[] {
  return itens.map((item, i) => {
    const resultado = schema.safeParse(item);
    if (!resultado.success) {
      throw new Error(
        `Dado inválido em "${nome}" [${i}]: ${resultado.error.message}`
      );
    }
    return resultado.data;
  });
}
