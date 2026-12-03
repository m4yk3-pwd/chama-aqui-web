import { useMutation } from '@tanstack/react-query'
import * as usuarioApi from '../api/usuarioApi'

export function useExcluirConta() {
  return useMutation({
    mutationFn: usuarioApi.excluirConta,
  })
}
