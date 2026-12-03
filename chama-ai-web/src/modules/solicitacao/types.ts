export type StatusSolicitacao = 'SOLICITADA' | 'CONCLUIDA' | 'CANCELADA'

export interface SolicitacaoRequest {
  prestadorId: string
  servicoId: string | null
  descricao: string
}

export interface Solicitacao {
  id: string
  status: StatusSolicitacao
  descricao: string
  prestadorId: string
  prestadorNome: string
  servicoId: string | null
  servicoTitulo: string | null
  categoriaNome: string | null
  clienteNome: string
  clienteEmail: string
  clienteTelefone: string | null
  solicitadaEm: string
  concluidaEm: string | null
  canceladaEm: string | null
  motivoCancelamento: string | null
  avaliada: boolean
  linkWhatsapp: string | null
}

export const ROTULO_STATUS_SOLICITACAO: Record<StatusSolicitacao, string> = {
  SOLICITADA: 'Pendente',
  CONCLUIDA: 'Concluída',
  CANCELADA: 'Cancelada',
}
