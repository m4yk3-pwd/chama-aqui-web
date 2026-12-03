import { keepPreviousData, useQuery } from '@tanstack/react-query'
import * as solicitacaoApi from '../api/solicitacaoApi'
import type { StatusSolicitacao } from '../types'

const TAMANHO_PAGINA = 10

export function useSolicitacoesEnviadas(status: StatusSolicitacao | null, pagina: number) {
  return useQuery({
    queryKey: ['solicitacoes', 'enviadas', status, pagina],
    queryFn: () => solicitacaoApi.listarSolicitacoesEnviadas(status, pagina, TAMANHO_PAGINA),
    placeholderData: keepPreviousData,
  })
}
