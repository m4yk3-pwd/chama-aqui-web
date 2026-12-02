import axios, { type InternalAxiosRequestConfig } from 'axios'
import type { Tokens } from '../types/api'
import { armazenamentoTokens } from './armazenamentoTokens'

declare module 'axios' {
  interface AxiosRequestConfig {
    publica?: boolean
  }
}

interface ConfigComRetentativa extends InternalAxiosRequestConfig {
  jaRenovouToken?: boolean
}

const URL_API = import.meta.env.VITE_API_URL

export const httpClient = axios.create({ baseURL: URL_API })

let renovacaoEmAndamento: Promise<string | null> | null = null

async function solicitarNovoAccessToken(): Promise<string | null> {
  const refreshToken = armazenamentoTokens.obterRefreshToken()
  if (!refreshToken) {
    return null
  }

  try {
    const { data } = await axios.post<Tokens>(`${URL_API}/auth/refresh`, { refreshToken })
    armazenamentoTokens.salvar(data)
    return data.accessToken
  } catch {
    armazenamentoTokens.limpar()
    return null
  }
}

export function renovarSessao() {
  renovacaoEmAndamento ??= solicitarNovoAccessToken().finally(() => {
    renovacaoEmAndamento = null
  })
  return renovacaoEmAndamento
}

httpClient.interceptors.request.use((config) => {
  const accessToken = armazenamentoTokens.obterAccessToken()
  if (!config.publica && accessToken) {
    config.headers.Authorization = `Bearer ${accessToken}`
  }
  return config
})

httpClient.interceptors.response.use(
  (resposta) => resposta,
  async (erro) => {
    const config = erro.config as ConfigComRetentativa | undefined
    const naoAutorizado = axios.isAxiosError(erro) && erro.response?.status === 401

    if (!naoAutorizado || !config || config.publica || config.jaRenovouToken) {
      throw erro
    }

    const novoAccessToken = await renovarSessao()
    if (!novoAccessToken) {
      throw erro
    }

    config.jaRenovouToken = true
    config.headers.Authorization = `Bearer ${novoAccessToken}`
    return httpClient(config)
  },
)
