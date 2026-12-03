import { useQuery } from '@tanstack/react-query'
import { interpretarErroApi } from '../../../shared/api/erroApi'
import { useAuth } from '../../auth'
import * as prestadorApi from '../api/prestadorApi'

export const CHAVE_MEU_PERFIL_PRESTADOR = ['prestadores', 'me'] as const

const STATUS_NAO_ENCONTRADO = 404

export function useMeuPerfilPrestador() {
  const { usuario } = useAuth()

  return useQuery({
    queryKey: [...CHAVE_MEU_PERFIL_PRESTADOR, usuario?.id],
    queryFn: async () => {
      try {
        return await prestadorApi.buscarMeuPerfil()
      } catch (erro) {
        if (interpretarErroApi(erro).status === STATUS_NAO_ENCONTRADO) {
          return null
        }
        throw erro
      }
    },
    enabled: !!usuario,
  })
}
