import { httpClient } from '../../../shared/api/httpClient'
import type { Tokens } from '../../../shared/types/api'
import type { CadastroRequest, LoginRequest, UsuarioCadastrado } from '../types'

export async function entrar(dados: LoginRequest) {
  const { data } = await httpClient.post<Tokens>('/auth/login', dados, { publica: true })
  return data
}

export async function cadastrar(dados: CadastroRequest) {
  const { data } = await httpClient.post<UsuarioCadastrado>('/auth/cadastro', dados, {
    publica: true,
  })
  return data
}

export async function sair() {
  await httpClient.post('/auth/logout')
}
