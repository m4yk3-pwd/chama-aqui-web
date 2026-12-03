import { useMutation, useQueryClient } from '@tanstack/react-query'
import * as prestadorApi from '../api/prestadorApi'

export function useRemoverFotoPortfolio() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: prestadorApi.removerFoto,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['prestadores'] }),
  })
}
