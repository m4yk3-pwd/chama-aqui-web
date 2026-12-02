import { useQuery } from '@tanstack/react-query'
import { interpretarErroApi } from '../../../shared/api/erroApi'
import * as prestadorApi from '../api/prestadorApi'

const STATUS_NAO_ENCONTRADO = 404

export function usePerfilPrestador(id: string) {
  return useQuery({
    queryKey: ['prestadores', 'perfil', id],
    queryFn: () => prestadorApi.buscarPerfilPublico(id),
    retry: (tentativas, erro) =>
      interpretarErroApi(erro).status !== STATUS_NAO_ENCONTRADO && tentativas < 1,
  })
}
