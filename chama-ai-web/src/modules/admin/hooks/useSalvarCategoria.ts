import { useMutation, useQueryClient } from '@tanstack/react-query'
import * as adminApi from '../api/adminApi'
import type { CategoriaRequest } from '../types'

interface SalvamentoCategoria {
  id: string | null
  dados: CategoriaRequest
}

export function useSalvarCategoria() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ id, dados }: SalvamentoCategoria) =>
      id ? adminApi.atualizarCategoria(id, dados) : adminApi.cadastrarCategoria(dados),
    onSuccess: () =>
      Promise.all([
        queryClient.invalidateQueries({ queryKey: ['admin'] }),
        queryClient.invalidateQueries({ queryKey: ['categorias'] }),
        queryClient.invalidateQueries({ queryKey: ['busca'] }),
      ]),
  })
}
