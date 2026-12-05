import { keepPreviousData, useQuery } from '@tanstack/react-query'
import * as adminApi from '../api/adminApi'
import type { AlvoModeracao } from '../types'

const TAMANHO_PAGINA = 10

export function useModeracoes(alvo: AlvoModeracao | null, pagina: number) {
  return useQuery({
    queryKey: ['admin', 'moderacoes', alvo, pagina],
    queryFn: () => adminApi.listarModeracoes(alvo, pagina, TAMANHO_PAGINA),
    placeholderData: keepPreviousData,
  })
}
