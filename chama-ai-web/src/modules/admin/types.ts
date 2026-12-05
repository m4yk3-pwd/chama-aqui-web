export type StatusConta = 'ATIVA' | 'SUSPENSA' | 'EXCLUIDA'

export interface UsuarioGerenciado {
  id: string
  nome: string
  email: string
  telefone: string | null
  fotoUrl: string | null
  status: StatusConta
  criadoEm: string
}

export interface FiltroUsuarios {
  termo: string | null
  status: StatusConta | null
}

export interface CategoriaRequest {
  nome: string
  descricao: string | null
  icone: string | null
}

export type AlvoModeracao = 'USUARIO' | 'PRESTADOR' | 'AVALIACAO' | 'CATEGORIA' | 'PERMISSAO'

export type AcaoModeracao =
  | 'SUSPENDER'
  | 'REATIVAR'
  | 'REMOVER'
  | 'RESTAURAR'
  | 'DESATIVAR'
  | 'CONCEDER'
  | 'REVOGAR'

export interface Moderacao {
  id: string
  administradorId: string
  administradorNome: string
  alvo: AlvoModeracao
  alvoId: string
  acao: AcaoModeracao
  motivo: string | null
  createdAt: string
}

export type ConteudoModeravel = Extract<AlvoModeracao, 'PRESTADOR' | 'AVALIACAO'>

export type AcaoConteudo = Extract<AcaoModeracao, 'REMOVER' | 'RESTAURAR'>

export const ROTULO_STATUS_CONTA: Record<StatusConta, string> = {
  ATIVA: 'Ativa',
  SUSPENSA: 'Suspensa',
  EXCLUIDA: 'Excluída',
}

export const ROTULO_ALVO_MODERACAO: Record<AlvoModeracao, string> = {
  USUARIO: 'Conta de usuário',
  PRESTADOR: 'Perfil de prestador',
  AVALIACAO: 'Avaliação',
  CATEGORIA: 'Categoria',
  PERMISSAO: 'Permissão',
}

export const ROTULO_ACAO_MODERACAO: Record<AcaoModeracao, string> = {
  SUSPENDER: 'Suspensão',
  REATIVAR: 'Reativação',
  REMOVER: 'Remoção',
  RESTAURAR: 'Restauração',
  DESATIVAR: 'Desativação',
  CONCEDER: 'Concessão',
  REVOGAR: 'Revogação',
}
