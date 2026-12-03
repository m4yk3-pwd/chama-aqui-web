import { useQuery } from '@tanstack/react-query'
import * as prestadorApi from '../api/prestadorApi'

export function useTiposContato() {
  return useQuery({
    queryKey: ['tiposContato'],
    queryFn: prestadorApi.listarTiposContato,
    staleTime: Infinity,
  })
}
