import { z } from 'zod'
import { campoEmail, campoNome, campoTelefone } from '../../../shared/utils/validacao'

export const cadastroSchema = z
  .object({
    tipoPerfil: z.enum(['CLIENTE', 'PRESTADOR'], 'Escolha como você quer usar o ChamaAqui.'),
    nome: campoNome,
    email: campoEmail,
    telefone: campoTelefone,
    senha: z
      .string()
      .min(8, 'A senha deve ter pelo menos 8 caracteres.')
      .max(72, 'A senha deve ter no máximo 72 caracteres.'),
    confirmacaoSenha: z.string().min(1, 'Confirme sua senha.'),
    aceiteTermos: z.boolean().refine((aceite) => aceite, 'É preciso aceitar os termos de uso.'),
  })
  .refine((dados) => dados.senha === dados.confirmacaoSenha, {
    path: ['confirmacaoSenha'],
    message: 'As senhas não conferem.',
  })

export type CadastroFormulario = z.infer<typeof cadastroSchema>
