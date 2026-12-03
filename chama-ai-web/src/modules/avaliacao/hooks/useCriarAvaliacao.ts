import { useMutation, useQueryClient } from '@tanstack/react-query'
import * as avaliacaoApi from '../api/avaliacaoApi'

export function useCriarAvaliacao() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: avaliacaoApi.criarAvaliacao,
    onSettled: () => queryClient.invalidateQueries({ queryKey: ['solicitacoes'] }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['avaliacoes'] })
      queryClient.invalidateQueries({ queryKey: ['prestadores'] })
      queryClient.invalidateQueries({ queryKey: ['busca'] })
    },
  })
}
