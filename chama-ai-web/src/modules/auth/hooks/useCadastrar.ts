import { useMutation } from '@tanstack/react-query'
import * as authApi from '../api/authApi'
import type { CadastroRequest } from '../types'
import { useAuth } from './useAuth'

export function useCadastrar() {
  const { entrar } = useAuth()

  return useMutation({
    mutationFn: async (dados: CadastroRequest) => {
      await authApi.cadastrar(dados)
      return entrar({ email: dados.email, senha: dados.senha })
    },
  })
}
