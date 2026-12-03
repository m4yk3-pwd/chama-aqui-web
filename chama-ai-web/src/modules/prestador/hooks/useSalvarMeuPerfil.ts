import { useMutation, useQueryClient } from '@tanstack/react-query'
import * as prestadorApi from '../api/prestadorApi'
import { CHAVE_MEU_PERFIL_PRESTADOR } from './useMeuPerfilPrestador'

export function useSalvarMeuPerfil() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: prestadorApi.salvarMeuPerfil,
    onSuccess: (perfil) => {
      queryClient.setQueriesData({ queryKey: CHAVE_MEU_PERFIL_PRESTADOR }, perfil)
      queryClient.invalidateQueries({ queryKey: ['prestadores', 'perfil'] })
      queryClient.invalidateQueries({ queryKey: ['busca'] })
    },
  })
}
