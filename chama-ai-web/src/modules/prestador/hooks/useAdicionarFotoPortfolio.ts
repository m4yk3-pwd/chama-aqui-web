import { useMutation, useQueryClient } from '@tanstack/react-query'
import * as prestadorApi from '../api/prestadorApi'

interface NovaFotoPortfolio {
  arquivo: File
  textoAlternativo: string | null
}

export function useAdicionarFotoPortfolio() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ arquivo, textoAlternativo }: NovaFotoPortfolio) =>
      prestadorApi.adicionarFoto(arquivo, textoAlternativo),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['prestadores'] }),
  })
}
