import { createContext, useContext } from 'react'

export type TipoNotificacao = 'sucesso' | 'erro' | 'aviso' | 'informacao'

export interface Notificacao {
  mensagem: string
  tipo?: TipoNotificacao
}

export interface ContextoNotificacao {
  notificar: (notificacao: Notificacao) => void
}

export const NotificacaoContext = createContext<ContextoNotificacao | null>(null)

export function useNotificacao() {
  const contexto = useContext(NotificacaoContext)
  if (!contexto) {
    throw new Error('useNotificacao precisa estar dentro de NotificacaoProvider')
  }
  return contexto
}
