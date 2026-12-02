import { createContext, useContext } from 'react'
import type { LoginRequest, UsuarioSessao } from '../types'

export interface ContextoAutenticacao {
  usuario: UsuarioSessao | null
  carregandoSessao: boolean
  entrar: (dados: LoginRequest) => Promise<UsuarioSessao | null>
  sair: () => Promise<void>
}

export const AuthContext = createContext<ContextoAutenticacao | null>(null)

export function useAuth() {
  const contexto = useContext(AuthContext)
  if (!contexto) {
    throw new Error('useAuth precisa estar dentro de AuthProvider')
  }
  return contexto
}
