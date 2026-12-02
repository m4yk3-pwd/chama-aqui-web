import type { Tokens } from '../types/api'

const CHAVE_REFRESH_TOKEN = 'chamaaqui.refreshToken'

type OuvinteAccessToken = (accessToken: string | null) => void

let accessToken: string | null = null
const ouvintes = new Set<OuvinteAccessToken>()

function notificar() {
  ouvintes.forEach((ouvinte) => ouvinte(accessToken))
}

export const armazenamentoTokens = {
  obterAccessToken() {
    return accessToken
  },

  obterRefreshToken() {
    return localStorage.getItem(CHAVE_REFRESH_TOKEN)
  },

  salvar(tokens: Pick<Tokens, 'accessToken' | 'refreshToken'>) {
    accessToken = tokens.accessToken
    localStorage.setItem(CHAVE_REFRESH_TOKEN, tokens.refreshToken)
    notificar()
  },

  limpar() {
    accessToken = null
    localStorage.removeItem(CHAVE_REFRESH_TOKEN)
    notificar()
  },

  inscrever(ouvinte: OuvinteAccessToken) {
    ouvintes.add(ouvinte)
    return () => {
      ouvintes.delete(ouvinte)
    }
  },
}
