import { keepPreviousData, useQuery } from '@tanstack/react-query'
import * as localizacaoApi from '../api/localizacaoApi'

export function useCidades(siglaEstado: string, nome: string) {
  return useQuery({
    queryKey: ['localizacao', 'cidades', siglaEstado, nome],
    queryFn: () => localizacaoApi.listarCidades(siglaEstado, nome),
    enabled: !!siglaEstado,
    staleTime: Infinity,
    placeholderData: keepPreviousData,
  })
}
