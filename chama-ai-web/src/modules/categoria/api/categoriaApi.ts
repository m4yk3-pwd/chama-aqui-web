import { httpClient } from '../../../shared/api/httpClient'
import type { Page } from '../../../shared/types/api'
import type { Categoria } from '../types'

const TAMANHO_MAXIMO_PAGINA = 100

export async function listarCategoriasAtivas() {
  const { data } = await httpClient.get<Page<Categoria>>('/categorias', {
    params: { size: TAMANHO_MAXIMO_PAGINA },
    publica: true,
  })
  return data.content
}
