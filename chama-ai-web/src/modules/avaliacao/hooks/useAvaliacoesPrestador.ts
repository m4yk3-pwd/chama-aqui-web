import { keepPreviousData, useQuery } from '@tanstack/react-query'
import * as avaliacaoApi from '../api/avaliacaoApi'

const TAMANHO_PAGINA = 10

export function useAvaliacoesPrestador(prestadorId: string, pagina: number) {
  return useQuery({
    queryKey: ['avaliacoes', 'prestador', prestadorId, pagina],
    queryFn: () => avaliacaoApi.listarAvaliacoesPrestador(prestadorId, pagina, TAMANHO_PAGINA),
    placeholderData: keepPreviousData,
  })
}
