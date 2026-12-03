import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useAuth } from '../../auth'
import * as favoritoApi from '../api/favoritoApi'
import { chaveIdsFavoritos } from './useIdsFavoritos'

interface AlteracaoFavorito {
  prestadorId: string
  favoritar: boolean
}

export function useAlternarFavorito() {
  const queryClient = useQueryClient()
  const { usuario } = useAuth()
  const chave = chaveIdsFavoritos(usuario?.id)

  return useMutation({
    mutationFn: ({ prestadorId, favoritar }: AlteracaoFavorito) =>
      favoritar ? favoritoApi.favoritar(prestadorId) : favoritoApi.desfavoritar(prestadorId),
    onMutate: async ({ prestadorId, favoritar }) => {
      await queryClient.cancelQueries({ queryKey: chave })
      const anteriores = queryClient.getQueryData<string[]>(chave)
      queryClient.setQueryData<string[]>(chave, (ids = []) =>
        favoritar ? [...ids.filter((id) => id !== prestadorId), prestadorId] : ids.filter((id) => id !== prestadorId),
      )
      return { anteriores }
    },
    onError: (_erro, _alteracao, contexto) => {
      queryClient.setQueryData(chave, contexto?.anteriores)
    },
    onSettled: () => queryClient.invalidateQueries({ queryKey: ['favoritos'] }),
  })
}
