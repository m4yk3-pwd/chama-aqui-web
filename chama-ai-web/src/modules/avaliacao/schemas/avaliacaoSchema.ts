import { z } from 'zod'

export const NOTA_MAXIMA = 5
export const TAMANHO_MAXIMO_COMENTARIO = 1000

export const avaliacaoSchema = z.object({
  nota: z.number().int().min(1, 'Escolha uma nota de 1 a 5.').max(NOTA_MAXIMA, 'Escolha uma nota de 1 a 5.'),
  comentario: z
    .string()
    .trim()
    .max(TAMANHO_MAXIMO_COMENTARIO, `O comentário deve ter no máximo ${TAMANHO_MAXIMO_COMENTARIO} caracteres.`),
})

export type AvaliacaoFormulario = z.infer<typeof avaliacaoSchema>
