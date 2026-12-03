import { httpClient } from '../../../shared/api/httpClient'
import type { Solicitacao, SolicitacaoRequest } from '../types'

export async function criarSolicitacao(dados: SolicitacaoRequest) {
  const { data } = await httpClient.post<Solicitacao>('/solicitacoes', dados)
  return data
}
