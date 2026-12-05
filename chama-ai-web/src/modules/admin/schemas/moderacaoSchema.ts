import { z } from 'zod'

export const TAMANHO_MAXIMO_MOTIVO = 500

export const moderacaoSchema = z.object({
  motivo: z
    .string()
    .trim()
    .max(TAMANHO_MAXIMO_MOTIVO, `O motivo deve ter no máximo ${TAMANHO_MAXIMO_MOTIVO} caracteres.`),
})

export type ModeracaoFormulario = z.infer<typeof moderacaoSchema>
