import { useMutation, useQueryClient } from '@tanstack/react-query'
import * as usuarioApi from '../api/usuarioApi'
import { CHAVE_MINHA_CONTA } from './useMinhaConta'

export function useAtualizarMinhaConta() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: usuarioApi.atualizarMinhaConta,
    onSuccess: (conta) => queryClient.setQueriesData({ queryKey: CHAVE_MINHA_CONTA }, conta),
  })
}
