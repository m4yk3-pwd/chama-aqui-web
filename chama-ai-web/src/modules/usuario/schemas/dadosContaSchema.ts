import { z } from 'zod'
import { campoEmail, campoNome, campoTelefone } from '../../../shared/utils/validacao'

export const dadosContaSchema = z.object({
  nome: campoNome,
  email: campoEmail,
  telefone: campoTelefone,
})

export type DadosContaFormulario = z.infer<typeof dadosContaSchema>
