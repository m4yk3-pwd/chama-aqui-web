export type StatusConta = 'ATIVA' | 'SUSPENSA' | 'EXCLUIDA'

export interface MinhaConta {
  id: string
  nome: string
  email: string
  telefone: string | null
  fotoUrl: string | null
  status: StatusConta
  criadoEm: string
}
