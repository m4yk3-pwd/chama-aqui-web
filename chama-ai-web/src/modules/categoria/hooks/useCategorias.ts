import { useQuery } from '@tanstack/react-query'
import * as categoriaApi from '../api/categoriaApi'

const CINCO_MINUTOS = 5 * 60 * 1000

export function useCategorias() {
  return useQuery({
    queryKey: ['categorias', 'ativas'],
    queryFn: categoriaApi.listarCategoriasAtivas,
    staleTime: CINCO_MINUTOS,
  })
}
