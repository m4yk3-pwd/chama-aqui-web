import { z } from 'zod'

export const loginSchema = z.object({
  email: z.string().trim().min(1, 'Informe seu e-mail.').pipe(z.email('E-mail inválido.')),
  senha: z.string().min(1, 'Informe sua senha.'),
})

export type LoginFormulario = z.infer<typeof loginSchema>
