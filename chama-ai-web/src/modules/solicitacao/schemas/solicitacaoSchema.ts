import { z } from 'zod'

export const TAMANHO_MAXIMO_DESCRICAO = 2000

export const solicitacaoSchema = z.object({
  servicoId: z.string(),
  descricao: z
    .string()
    .trim()
    .min(1, 'Conte o que você precisa.')
    .max(TAMANHO_MAXIMO_DESCRICAO, `A descrição deve ter no máximo ${TAMANHO_MAXIMO_DESCRICAO} caracteres.`),
})

export type SolicitacaoFormulario = z.infer<typeof solicitacaoSchema>
