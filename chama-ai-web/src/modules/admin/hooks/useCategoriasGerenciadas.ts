import { keepPreviousData, useQuery } from '@tanstack/react-query'
import * as adminApi from '../api/adminApi'

const TAMANHO_PAGINA = 20

export function useCategoriasGerenciadas(pagina: number) {
  return useQuery({
    queryKey: ['admin', 'categorias', pagina],
    queryFn: () => adminApi.listarTodasCategorias(pagina, TAMANHO_PAGINA),
    placeholderData: keepPreviousData,
  })
}
