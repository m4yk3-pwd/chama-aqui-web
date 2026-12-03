import { httpClient } from '../../../shared/api/httpClient'
import type { Page } from '../../../shared/types/api'
import type { Solicitacao, SolicitacaoRequest, StatusSolicitacao } from '../types'

export async function criarSolicitacao(dados: SolicitacaoRequest) {
  const { data } = await httpClient.post<Solicitacao>('/solicitacoes', dados)
  return data
}

export async function listarSolicitacoesEnviadas(
  status: StatusSolicitacao | null,
  pagina: number,
  tamanhoPagina: number,
) {
  const { data } = await httpClient.get<Page<Solicitacao>>('/solicitacoes/enviadas', {
    params: { status: status ?? undefined, page: pagina, size: tamanhoPagina },
  })
  return data
}

export async function cancelarSolicitacao(id: string, motivo: string | null) {
  const { data } = await httpClient.patch<Solicitacao>(`/solicitacoes/${id}/cancelar`, { motivo })
  return data
}

export async function listarSolicitacoesRecebidas(
  status: StatusSolicitacao | null,
  pagina: number,
  tamanhoPagina: number,
) {
  const { data } = await httpClient.get<Page<Solicitacao>>('/solicitacoes/recebidas', {
    params: { status: status ?? undefined, page: pagina, size: tamanhoPagina },
  })
  return data
}

export async function concluirSolicitacao(id: string) {
  const { data } = await httpClient.patch<Solicitacao>(`/solicitacoes/${id}/concluir`)
  return data
}
