import type { Categoria } from '../categoria'
import type { Cidade } from '../localizacao'

export const DIAS_SEMANA = [
  'DOMINGO',
  'SEGUNDA',
  'TERCA',
  'QUARTA',
  'QUINTA',
  'SEXTA',
  'SABADO',
] as const

export type DiaSemana = (typeof DIAS_SEMANA)[number]

export const ROTULO_DIA_SEMANA: Record<DiaSemana, string> = {
  DOMINGO: 'Domingo',
  SEGUNDA: 'Segunda-feira',
  TERCA: 'Terça-feira',
  QUARTA: 'Quarta-feira',
  QUINTA: 'Quinta-feira',
  SEXTA: 'Sexta-feira',
  SABADO: 'Sábado',
}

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

export interface ContatoPrestador {
  tipo: string
  tipoNome: string
  valor: string
  principal: boolean
  link: string | null
}

export interface ServicoPrestador {
  id: string
  categoriaId: string
  categoriaNome: string
  titulo: string
  descricao: string | null
  precoAPartirDe: number | null
  unidadePreco: string | null
}

export interface FotoPrestador {
  id: string
  url: string
  textoAlternativo: string | null
  ordem: number
}

export interface Disponibilidade {
  dia: DiaSemana
  horaInicio: string
  horaFim: string
}

export interface PerfilPrestador {
  id: string
  nomeProfissional: string
  fotoUrl: string | null
  descricao: string | null
  anosExperiencia: number | null
  cidade: Cidade
  latitude: number | null
  longitude: number | null
  raioAtendimentoKm: number | null
  notaMedia: number | null
  totalAvaliacoes: number
  categorias: Categoria[]
  regioesAtuacao: Cidade[]
  contatos: ContatoPrestador[]
  servicos: ServicoPrestador[]
  fotos: FotoPrestador[]
  disponibilidades: Disponibilidade[]
}
