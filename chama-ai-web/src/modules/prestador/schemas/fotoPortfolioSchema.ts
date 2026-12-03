import { z } from 'zod'

export const fotoPortfolioSchema = z.object({
  textoAlternativo: z.string().trim().max(255, 'A descrição deve ter no máximo 255 caracteres.'),
})

export type FotoPortfolioFormulario = z.infer<typeof fotoPortfolioSchema>
