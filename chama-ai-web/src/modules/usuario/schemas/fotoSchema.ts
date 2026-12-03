import { z } from 'zod'

export const TIPOS_FOTO_ACEITOS = ['image/jpeg', 'image/png', 'image/webp']

const TAMANHO_MAXIMO_FOTO = 5 * 1024 * 1024

export const fotoSchema = z
  .instanceof(File)
  .refine((arquivo) => TIPOS_FOTO_ACEITOS.includes(arquivo.type), 'Envie uma imagem JPEG, PNG ou WebP.')
  .refine((arquivo) => arquivo.size <= TAMANHO_MAXIMO_FOTO, 'A foto deve ter no máximo 5 MB.')
