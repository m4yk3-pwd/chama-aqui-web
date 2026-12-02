export interface Estado {
  id: string
  codigoIbge: number
  sigla: string
  nome: string
}

export interface Cidade {
  id: string
  codigoIbge: number
  nome: string
  uf: string
}

export type CidadeSelecionada = Pick<Cidade, 'id' | 'nome' | 'uf'>
