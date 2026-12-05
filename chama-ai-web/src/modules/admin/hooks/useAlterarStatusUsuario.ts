import { useMutation, useQueryClient } from '@tanstack/react-query'
import * as adminApi from '../api/adminApi'

interface AlteracaoStatusUsuario {
  id: string
  suspender: boolean
}

export function useAlterarStatusUsuario() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ id, suspender }: AlteracaoStatusUsuario) =>
      suspender ? adminApi.suspenderUsuario(id) : adminApi.reativarUsuario(id),
    onSuccess: () =>
      Promise.all([
        queryClient.invalidateQueries({ queryKey: ['admin'] }),
        queryClient.invalidateQueries({ queryKey: ['prestadores'] }),
        queryClient.invalidateQueries({ queryKey: ['busca'] }),
      ]),
  })
}
