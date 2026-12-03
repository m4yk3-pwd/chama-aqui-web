import { useMutation, useQueryClient } from '@tanstack/react-query'
import * as solicitacaoApi from '../api/solicitacaoApi'

export function useCriarSolicitacao() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: solicitacaoApi.criarSolicitacao,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['solicitacoes'] }),
  })
}
