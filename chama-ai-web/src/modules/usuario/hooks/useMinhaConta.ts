import { useQuery } from '@tanstack/react-query'
import { useAuth } from '../../auth'
import * as usuarioApi from '../api/usuarioApi'

export function useMinhaConta() {
  const { usuario } = useAuth()

  return useQuery({
    queryKey: ['usuario', 'me', usuario?.id],
    queryFn: usuarioApi.obterMinhaConta,
    enabled: !!usuario,
  })
}
