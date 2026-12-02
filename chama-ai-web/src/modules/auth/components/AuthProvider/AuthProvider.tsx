import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import { useQueryClient } from '@tanstack/react-query'
import { armazenamentoTokens } from '../../../../shared/api/armazenamentoTokens'
import { renovarSessao } from '../../../../shared/api/httpClient'
import * as authApi from '../../api/authApi'
import { decodificarPayloadJwt } from '../../../../shared/utils/jwt'
import { AuthContext, type ContextoAutenticacao } from '../../hooks/useAuth'
import type { LoginRequest, PerfilUsuario, UsuarioSessao } from '../../types'

const PERFIS: PerfilUsuario[] = ['CLIENTE', 'PRESTADOR', 'ADMINISTRADOR']

function usuarioDoToken(accessToken: string | null): UsuarioSessao | null {
  if (!accessToken) {
    return null
  }

  const payload = decodificarPayloadJwt(accessToken)
  if (!payload || typeof payload.sub !== 'string') {
    return null
  }

  const authorities = Array.isArray(payload.authorities) ? payload.authorities : []
  const perfil = PERFIS.find((codigo) => authorities.includes(`ROLE_${codigo}`)) ?? null

  return {
    id: payload.sub,
    email: typeof payload.email === 'string' ? payload.email : '',
    perfil,
  }
}

interface AuthProviderProps {
  children: ReactNode
}

export function AuthProvider({ children }: AuthProviderProps) {
  const queryClient = useQueryClient()
  const [accessToken, setAccessToken] = useState(armazenamentoTokens.obterAccessToken)
  const [carregandoSessao, setCarregandoSessao] = useState(
    () => !armazenamentoTokens.obterAccessToken() && !!armazenamentoTokens.obterRefreshToken(),
  )

  useEffect(() => armazenamentoTokens.inscrever(setAccessToken), [])

  useEffect(() => {
    if (!carregandoSessao) {
      return
    }
    renovarSessao().finally(() => setCarregandoSessao(false))
  }, [carregandoSessao])

  const entrar = useCallback(async (dados: LoginRequest) => {
    const tokens = await authApi.entrar(dados)
    armazenamentoTokens.salvar(tokens)
    return usuarioDoToken(tokens.accessToken)
  }, [])

  const sair = useCallback(async () => {
    await authApi.sair().catch(() => undefined)
    armazenamentoTokens.limpar()
    queryClient.clear()
  }, [queryClient])

  const contexto = useMemo<ContextoAutenticacao>(
    () => ({ usuario: usuarioDoToken(accessToken), carregandoSessao, entrar, sair }),
    [accessToken, carregandoSessao, entrar, sair],
  )

  return <AuthContext value={contexto}>{children}</AuthContext>
}
