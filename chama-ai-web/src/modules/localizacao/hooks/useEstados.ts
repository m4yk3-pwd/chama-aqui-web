import { useQuery } from '@tanstack/react-query'
import * as localizacaoApi from '../api/localizacaoApi'

export function useEstados() {
  return useQuery({
    queryKey: ['localizacao', 'estados'],
    queryFn: localizacaoApi.listarEstados,
    staleTime: Infinity,
  })
}
