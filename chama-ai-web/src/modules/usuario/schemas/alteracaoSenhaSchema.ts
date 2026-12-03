import { z } from 'zod'

export const alteracaoSenhaSchema = z
  .object({
    senhaAtual: z.string().min(1, 'Informe sua senha atual.'),
    novaSenha: z
      .string()
      .min(8, 'A nova senha deve ter pelo menos 8 caracteres.')
      .max(72, 'A nova senha deve ter no máximo 72 caracteres.'),
    confirmacaoNovaSenha: z.string().min(1, 'Confirme a nova senha.'),
  })
  .refine((dados) => dados.novaSenha === dados.confirmacaoNovaSenha, {
    path: ['confirmacaoNovaSenha'],
    message: 'As senhas não conferem.',
  })

export type AlteracaoSenhaFormulario = z.infer<typeof alteracaoSenhaSchema>
