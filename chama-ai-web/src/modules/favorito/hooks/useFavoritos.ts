import { keepPreviousData, useQuery } from '@tanstack/react-query'
import * as favoritoApi from '../api/favoritoApi'

const TAMANHO_PAGINA = 12

export function useFavoritos(pagina: number) {
  return useQuery({
    queryKey: ['favoritos', 'lista', pagina],
    queryFn: () => favoritoApi.listarFavoritos(pagina, TAMANHO_PAGINA),
    placeholderData: keepPreviousData,
  })
}
