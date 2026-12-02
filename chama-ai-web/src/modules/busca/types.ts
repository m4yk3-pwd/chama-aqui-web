import type { CidadeSelecionada } from '../localizacao'
import type { DiaSemana } from '../prestador'

export type OrdenacaoBusca = 'AVALIACAO' | 'PRECO' | 'DISTANCIA' | 'NOME'

export interface FiltroBuscaPrestador {
  termo: string | null
  categoriaId: string | null
  cidadeId: string | null
  latitude: number | null
  longitude: number | null
  distanciaMaximaKm: number | null
  notaMinima: number | null
  precoMaximo: number | null
  dia: DiaSemana | null
  horario: string | null
  ordenacao: OrdenacaoBusca | null
}

export interface ParametrosBuscaPrestadores extends FiltroBuscaPrestador {
  page: number
  size: number
}

export interface FiltrosBusca {
  termo: string
  categoriaId: string | null
  cidade: CidadeSelecionada | null
  notaMinima: number | null
  precoMaximo: number | null
  dia: DiaSemana | null
  horario: string | null
  ordenacao: OrdenacaoBusca | null
}
