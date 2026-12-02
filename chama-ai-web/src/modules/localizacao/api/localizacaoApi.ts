import { httpClient } from '../../../shared/api/httpClient'
import type { Page } from '../../../shared/types/api'
import type { Cidade, Estado } from '../types'

const TAMANHO_PAGINA_CIDADES = 20

export async function listarEstados() {
  const { data } = await httpClient.get<Estado[]>('/estados', { publica: true })
  return data
}

export async function listarCidades(siglaEstado: string, nome: string) {
  const { data } = await httpClient.get<Page<Cidade>>(`/estados/${siglaEstado}/cidades`, {
    params: { nome: nome || undefined, size: TAMANHO_PAGINA_CIDADES },
    publica: true,
  })
  return data.content
}
