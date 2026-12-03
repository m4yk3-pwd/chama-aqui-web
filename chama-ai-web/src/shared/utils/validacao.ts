import { z } from 'zod'

export const campoNome = z
  .string()
  .trim()
  .min(1, 'Informe seu nome.')
  .max(255, 'O nome deve ter no máximo 255 caracteres.')

export const campoEmail = z
  .string()
  .trim()
  .min(1, 'Informe seu e-mail.')
  .max(255, 'O e-mail deve ter no máximo 255 caracteres.')
  .pipe(z.email('E-mail inválido.'))

export const campoTelefone = z
  .string()
  .trim()
  .refine(
    (telefone) => telefone === '' || /^\d{10,11}$/.test(apenasDigitos(telefone)),
    'Informe o telefone com DDD, ex.: (31) 99999-9999.',
  )

export function apenasDigitos(texto: string) {
  return texto.replace(/\D/g, '')
}
