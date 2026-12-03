import { z } from 'zod'

export const TAMANHO_MAXIMO_MOTIVO = 500

export const cancelamentoSchema = z.object({
  motivo: z
    .string()
    .trim()
    .max(TAMANHO_MAXIMO_MOTIVO, `O motivo deve ter no máximo ${TAMANHO_MAXIMO_MOTIVO} caracteres.`),
})

export type CancelamentoFormulario = z.infer<typeof cancelamentoSchema>
