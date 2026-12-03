import { httpClient } from '../../../shared/api/httpClient'
import type { Page } from '../../../shared/types/api'
import type { Avaliacao, AvaliacaoRequest } from '../types'

export async function listarAvaliacoesPrestador(prestadorId: string, pagina: number, tamanhoPagina: number) {
  const { data } = await httpClient.get<Page<Avaliacao>>(`/prestadores/${prestadorId}/avaliacoes`, {
    params: { page: pagina, size: tamanhoPagina },
    publica: true,
  })
  return data
}

export async function criarAvaliacao(dados: AvaliacaoRequest) {
  const { data } = await httpClient.post<Avaliacao>('/avaliacoes', dados)
  return data
}
