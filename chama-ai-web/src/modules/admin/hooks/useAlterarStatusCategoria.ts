import { useMutation, useQueryClient } from '@tanstack/react-query'
import * as adminApi from '../api/adminApi'

interface AlteracaoStatusCategoria {
  id: string
  ativar: boolean
}

export function useAlterarStatusCategoria() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ id, ativar }: AlteracaoStatusCategoria) =>
      ativar ? adminApi.ativarCategoria(id) : adminApi.desativarCategoria(id),
    onSuccess: () =>
      Promise.all([
        queryClient.invalidateQueries({ queryKey: ['admin'] }),
        queryClient.invalidateQueries({ queryKey: ['categorias'] }),
        queryClient.invalidateQueries({ queryKey: ['busca'] }),
      ]),
  })
}
