import { useMutation, useQueryClient } from '@tanstack/react-query'
import * as usuarioApi from '../api/usuarioApi'
import { CHAVE_MINHA_CONTA } from './useMinhaConta'

export function useRemoverFoto() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: usuarioApi.removerFoto,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: CHAVE_MINHA_CONTA }),
  })
}
