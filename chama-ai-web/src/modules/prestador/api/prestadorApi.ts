import { httpClient } from '../../../shared/api/httpClient'
import type { PerfilPrestador } from '../types'

export async function buscarPerfilPublico(id: string) {
  const { data } = await httpClient.get<PerfilPrestador>(`/prestadores/${id}`, { publica: true })
  return data
}
