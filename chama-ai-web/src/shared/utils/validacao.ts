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

export const TIPOS_IMAGEM_ACEITOS = ['image/jpeg', 'image/png', 'image/webp']

const TAMANHO_MAXIMO_IMAGEM = 5 * 1024 * 1024

export const campoImagem = z
  .instanceof(File)
  .refine((arquivo) => TIPOS_IMAGEM_ACEITOS.includes(arquivo.type), 'Envie uma imagem JPEG, PNG ou WebP.')
  .refine((arquivo) => arquivo.size <= TAMANHO_MAXIMO_IMAGEM, 'A imagem deve ter no máximo 5 MB.')
