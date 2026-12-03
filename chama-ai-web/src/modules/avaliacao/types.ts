export interface Avaliacao {
  id: string
  nota: number
  comentario: string | null
  autor: string
  servicoTitulo: string | null
  avaliadaEm: string
}

export interface AvaliacaoRequest {
  solicitacaoId: string
  nota: number
  comentario: string | null
}
