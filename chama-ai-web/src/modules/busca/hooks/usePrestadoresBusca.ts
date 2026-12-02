import { keepPreviousData, useQuery } from '@tanstack/react-query'
import * as buscaApi from '../api/buscaApi'
import type { FiltrosBusca, ParametrosBuscaPrestadores } from '../types'

interface OpcoesBusca {
  pagina?: number
  tamanhoPagina?: number
}

const TAMANHO_PAGINA_PADRAO = 12

function montarParametros(
  filtros: Partial<FiltrosBusca>,
  pagina: number,
  tamanhoPagina: number,
): ParametrosBuscaPrestadores {
  return {
    termo: filtros.termo?.trim() || null,
    categoriaId: filtros.categoriaId ?? null,
    cidadeId: filtros.cidade?.id ?? null,
    latitude: null,
    longitude: null,
    distanciaMaximaKm: null,
    notaMinima: filtros.notaMinima ?? null,
    precoMaximo: filtros.precoMaximo ?? null,
    dia: filtros.dia ?? null,
    horario: filtros.horario ?? null,
    ordenacao: filtros.ordenacao ?? null,
    page: pagina,
    size: tamanhoPagina,
  }
}

export function usePrestadoresBusca(
  filtros: Partial<FiltrosBusca>,
  { pagina = 0, tamanhoPagina = TAMANHO_PAGINA_PADRAO }: OpcoesBusca = {},
) {
  const parametros = montarParametros(filtros, pagina, tamanhoPagina)

  return useQuery({
    queryKey: ['busca', 'prestadores', parametros],
    queryFn: () => buscaApi.buscarPrestadores(parametros),
    placeholderData: keepPreviousData,
  })
}
