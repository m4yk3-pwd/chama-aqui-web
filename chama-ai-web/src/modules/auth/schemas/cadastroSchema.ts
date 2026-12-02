import { z } from 'zod'

export const cadastroSchema = z
  .object({
    tipoPerfil: z.enum(['CLIENTE', 'PRESTADOR'], 'Escolha como você quer usar o ChamaAqui.'),
    nome: z
      .string()
      .trim()
      .min(1, 'Informe seu nome.')
      .max(255, 'O nome deve ter no máximo 255 caracteres.'),
    email: z
      .string()
      .trim()
      .min(1, 'Informe seu e-mail.')
      .max(255, 'O e-mail deve ter no máximo 255 caracteres.')
      .pipe(z.email('E-mail inválido.')),
    telefone: z
      .string()
      .trim()
      .refine(
        (telefone) => telefone === '' || /^\d{10,11}$/.test(telefone.replace(/\D/g, '')),
        'Informe o telefone com DDD, ex.: (31) 99999-9999.',
      ),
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
