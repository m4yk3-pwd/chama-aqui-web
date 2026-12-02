import axios from 'axios'
import type { ErrorMessage } from '../types/api'

export interface ErroApi {
  status: number | null
  mensagem: string
  campos: Record<string, string>
}

const MENSAGEM_SEM_CONEXAO =
  'Não foi possível conectar ao servidor. Verifique sua conexão e tente novamente.'
const MENSAGEM_INESPERADA = 'Algo deu errado. Tente novamente em instantes.'

function ehErrorMessage(dados: unknown): dados is ErrorMessage {
  return typeof dados === 'object' && dados !== null && 'message' in dados && 'code' in dados
}

export function interpretarErroApi(erro: unknown): ErroApi {
  if (!axios.isAxiosError(erro)) {
    return { status: null, mensagem: MENSAGEM_INESPERADA, campos: {} }
  }

  if (!erro.response) {
    return { status: null, mensagem: MENSAGEM_SEM_CONEXAO, campos: {} }
  }

  const { status, data } = erro.response
  if (!ehErrorMessage(data)) {
    return { status, mensagem: MENSAGEM_INESPERADA, campos: {} }
  }

  const campos = Object.fromEntries(
    (data.details ?? []).map((detalhe) => [detalhe.field, detalhe.message]),
  )

  return { status, mensagem: data.message, campos }
}
