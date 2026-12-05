import { httpClient } from '../../../shared/api/httpClient'
import type { Page } from '../../../shared/types/api'
import type { Categoria } from '../../categoria'
import type {
  AcaoConteudo,
  AlvoModeracao,
  CategoriaRequest,
  ConteudoModeravel,
  FiltroUsuarios,
  Moderacao,
  UsuarioGerenciado,
} from '../types'

const CAMINHO_CONTEUDO: Record<ConteudoModeravel, string> = {
  PRESTADOR: 'prestadores',
  AVALIACAO: 'avaliacoes',
}

const CAMINHO_ACAO: Record<AcaoConteudo, string> = {
  REMOVER: 'remover',
  RESTAURAR: 'restaurar',
}

export async function buscarUsuarios(filtro: FiltroUsuarios, pagina: number, tamanhoPagina: number) {
  const { data } = await httpClient.get<Page<UsuarioGerenciado>>('/admin/usuarios', {
    params: {
      termo: filtro.termo ?? undefined,
      status: filtro.status ?? undefined,
      page: pagina,
      size: tamanhoPagina,
    },
  })
  return data
}

export async function suspenderUsuario(id: string) {
  await httpClient.patch(`/admin/usuarios/${id}/suspender`)
}

export async function reativarUsuario(id: string) {
  await httpClient.patch(`/admin/usuarios/${id}/reativar`)
}

export async function listarTodasCategorias(pagina: number, tamanhoPagina: number) {
  const { data } = await httpClient.get<Page<Categoria>>('/admin/categorias', {
    params: { page: pagina, size: tamanhoPagina },
  })
  return data
}

export async function cadastrarCategoria(dados: CategoriaRequest) {
  const { data } = await httpClient.post<Categoria>('/categorias', dados)
  return data
}

export async function atualizarCategoria(id: string, dados: CategoriaRequest) {
  const { data } = await httpClient.put<Categoria>(`/categorias/${id}`, dados)
  return data
}

export async function ativarCategoria(id: string) {
  await httpClient.patch(`/categorias/${id}/ativar`)
}

export async function desativarCategoria(id: string) {
  await httpClient.patch(`/categorias/${id}/desativar`)
}

export async function moderarConteudo(
  conteudo: ConteudoModeravel,
  id: string,
  acao: AcaoConteudo,
  motivo: string | null,
) {
  await httpClient.patch(`/admin/${CAMINHO_CONTEUDO[conteudo]}/${id}/${CAMINHO_ACAO[acao]}`, { motivo })
}

export async function listarModeracoes(alvo: AlvoModeracao | null, pagina: number, tamanhoPagina: number) {
  const { data } = await httpClient.get<Page<Moderacao>>('/admin/moderacoes', {
    params: { alvo: alvo ?? undefined, page: pagina, size: tamanhoPagina },
  })
  return data
}
