import { z } from 'zod'

export const LIMITES_CATEGORIA = {
  nome: 100,
  descricao: 500,
  icone: 100,
} as const

export const categoriaSchema = z.object({
  nome: z
    .string()
    .trim()
    .min(1, 'Informe o nome da categoria.')
    .max(LIMITES_CATEGORIA.nome, `O nome deve ter no máximo ${LIMITES_CATEGORIA.nome} caracteres.`),
  descricao: z
    .string()
    .trim()
    .max(LIMITES_CATEGORIA.descricao, `A descrição deve ter no máximo ${LIMITES_CATEGORIA.descricao} caracteres.`),
  icone: z
    .string()
    .trim()
    .max(LIMITES_CATEGORIA.icone, `O ícone deve ter no máximo ${LIMITES_CATEGORIA.icone} caracteres.`),
})

export type CategoriaFormulario = z.infer<typeof categoriaSchema>
