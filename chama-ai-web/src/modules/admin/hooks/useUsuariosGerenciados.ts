import { keepPreviousData, useQuery } from '@tanstack/react-query'
import * as adminApi from '../api/adminApi'
import type { FiltroUsuarios } from '../types'

const TAMANHO_PAGINA = 10

export function useUsuariosGerenciados(filtro: FiltroUsuarios, pagina: number) {
  return useQuery({
    queryKey: ['admin', 'usuarios', filtro, pagina],
    queryFn: () => adminApi.buscarUsuarios(filtro, pagina, TAMANHO_PAGINA),
    placeholderData: keepPreviousData,
  })
}
