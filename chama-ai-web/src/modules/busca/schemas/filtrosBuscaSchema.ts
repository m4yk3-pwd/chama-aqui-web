import { z } from 'zod'
import { FORMATO_HORARIO } from '../hooks/useFiltrosBusca'

export function converterPreco(texto: string) {
  const textoLimpo = texto.trim()
  if (!textoLimpo.includes(',')) {
    return Number(textoLimpo)
  }
  return Number(textoLimpo.replace(/\./g, '').replace(',', '.'))
}

export const filtrosBuscaSchema = z.object({
  categoriaId: z.string(),
  notaMinima: z.string(),
  precoMaximo: z
    .string()
    .trim()
    .refine((texto) => {
      if (texto === '') {
        return true
      }
      const preco = converterPreco(texto)
      return Number.isFinite(preco) && preco >= 0
    }, 'Informe um valor válido, ex.: 150 ou 150,00.'),
  dia: z.string(),
  horario: z
    .string()
    .refine((texto) => texto === '' || FORMATO_HORARIO.test(texto), 'Informe o horário no formato HH:mm.'),
})

export type FiltrosBuscaFormulario = z.infer<typeof filtrosBuscaSchema>
