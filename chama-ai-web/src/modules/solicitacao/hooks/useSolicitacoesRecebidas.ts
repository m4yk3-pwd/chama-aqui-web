import { keepPreviousData, useQuery } from '@tanstack/react-query'
import { interpretarErroApi } from '../../../shared/api/erroApi'
import * as solicitacaoApi from '../api/solicitacaoApi'
import type { StatusSolicitacao } from '../types'

const TAMANHO_PAGINA = 10
const STATUS_NAO_ENCONTRADO = 404

export function useSolicitacoesRecebidas(status: StatusSolicitacao | null, pagina: number) {
  return useQuery({
    queryKey: ['solicitacoes', 'recebidas', status, pagina],
    queryFn: () => solicitacaoApi.listarSolicitacoesRecebidas(status, pagina, TAMANHO_PAGINA),
    placeholderData: keepPreviousData,
    retry: (tentativas, erro) => interpretarErroApi(erro).status !== STATUS_NAO_ENCONTRADO && tentativas < 1,
  })
}
