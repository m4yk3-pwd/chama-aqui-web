import { httpClient } from '../../../shared/api/httpClient'
import type { Page } from '../../../shared/types/api'
import type { Favorito } from '../types'

export async function listarFavoritos(pagina: number, tamanhoPagina: number) {
  const { data } = await httpClient.get<Page<Favorito>>('/favoritos', {
    params: { page: pagina, size: tamanhoPagina },
  })
  return data
}

export async function listarIdsFavoritos() {
  const { data } = await httpClient.get<string[]>('/favoritos/ids')
  return data
}

export async function favoritar(prestadorId: string) {
  await httpClient.put(`/favoritos/${prestadorId}`)
}

export async function desfavoritar(prestadorId: string) {
  await httpClient.delete(`/favoritos/${prestadorId}`)
}
