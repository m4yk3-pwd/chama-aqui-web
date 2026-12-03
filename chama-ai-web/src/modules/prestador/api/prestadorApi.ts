import { httpClient } from '../../../shared/api/httpClient'
import type { FotoPrestador, PerfilPrestador, PerfilPrestadorRequest, TipoContato } from '../types'

export async function buscarPerfilPublico(id: string) {
  const { data } = await httpClient.get<PerfilPrestador>(`/prestadores/${id}`, { publica: true })
  return data
}

export async function buscarMeuPerfil() {
  const { data } = await httpClient.get<PerfilPrestador>('/prestadores/me')
  return data
}

export async function salvarMeuPerfil(dados: PerfilPrestadorRequest) {
  const { data } = await httpClient.put<PerfilPrestador>('/prestadores/me', dados)
  return data
}

export async function adicionarFoto(arquivo: File, textoAlternativo: string | null) {
  const formulario = new FormData()
  formulario.append('arquivo', arquivo)
  if (textoAlternativo) {
    formulario.append('textoAlternativo', textoAlternativo)
  }
  const { data } = await httpClient.post<FotoPrestador>('/prestadores/me/fotos', formulario)
  return data
}

export async function removerFoto(fotoId: string) {
  await httpClient.delete(`/prestadores/me/fotos/${fotoId}`)
}

export async function listarTiposContato() {
  const { data } = await httpClient.get<TipoContato[]>('/tipos-contato', { publica: true })
  return data
}
