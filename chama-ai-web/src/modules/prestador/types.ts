import type { Cidade } from '../localizacao'

export type DiaSemana =
  | 'DOMINGO'
  | 'SEGUNDA'
  | 'TERCA'
  | 'QUARTA'
  | 'QUINTA'
  | 'SEXTA'
  | 'SABADO'

export interface PrestadorResumo {
  id: string
  nomeProfissional: string
  fotoUrl: string | null
  cidade: Cidade
  notaMedia: number | null
  totalAvaliacoes: number
  categorias: string[]
  menorPreco: number | null
  distanciaKm: number | null
}
