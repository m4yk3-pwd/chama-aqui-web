import { useMutation, useQueryClient } from '@tanstack/react-query'
import * as solicitacaoApi from '../api/solicitacaoApi'

export function useConcluirSolicitacao() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: solicitacaoApi.concluirSolicitacao,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['solicitacoes'] }),
  })
}
