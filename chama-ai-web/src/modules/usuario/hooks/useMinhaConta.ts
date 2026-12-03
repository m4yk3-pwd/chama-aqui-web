import { useQuery } from '@tanstack/react-query'
import { useAuth } from '../../auth'
import * as usuarioApi from '../api/usuarioApi'

export const CHAVE_MINHA_CONTA = ['usuario', 'me'] as const

export function useMinhaConta() {
  const { usuario } = useAuth()

  return useQuery({
    queryKey: [...CHAVE_MINHA_CONTA, usuario?.id],
    queryFn: usuarioApi.obterMinhaConta,
    enabled: !!usuario,
  })
}
