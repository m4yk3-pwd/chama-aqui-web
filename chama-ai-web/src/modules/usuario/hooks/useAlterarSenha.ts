import { useMutation } from '@tanstack/react-query'
import * as usuarioApi from '../api/usuarioApi'

export function useAlterarSenha() {
  return useMutation({
    mutationFn: usuarioApi.alterarSenha,
  })
}
