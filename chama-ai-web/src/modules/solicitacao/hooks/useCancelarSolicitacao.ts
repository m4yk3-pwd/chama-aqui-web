import { useMutation, useQueryClient } from '@tanstack/react-query'
import * as solicitacaoApi from '../api/solicitacaoApi'

interface CancelamentoSolicitacao {
  id: string
  motivo: string | null
}

export function useCancelarSolicitacao() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ id, motivo }: CancelamentoSolicitacao) => solicitacaoApi.cancelarSolicitacao(id, motivo),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['solicitacoes'] }),
  })
}
