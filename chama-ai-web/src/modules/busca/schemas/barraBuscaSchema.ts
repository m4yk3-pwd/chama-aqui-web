import { z } from 'zod'

export const barraBuscaSchema = z.object({
  termo: z.string().trim().max(100, 'A busca deve ter no máximo 100 caracteres.'),
  cidade: z
    .object({
      id: z.string(),
      nome: z.string(),
      uf: z.string(),
    })
    .nullable(),
})

export type BarraBuscaFormulario = z.infer<typeof barraBuscaSchema>
