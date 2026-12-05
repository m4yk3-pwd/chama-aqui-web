import { useMutation, useQueryClient } from '@tanstack/react-query'
import * as adminApi from '../api/adminApi'
import type { AcaoConteudo, ConteudoModeravel } from '../types'

export interface ModeracaoConteudo {
  conteudo: ConteudoModeravel
  id: string
  acao: AcaoConteudo
  motivo: string | null
}

export function useModerarConteudo() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ conteudo, id, acao, motivo }: ModeracaoConteudo) =>
      adminApi.moderarConteudo(conteudo, id, acao, motivo),
    onSuccess: () =>
      Promise.all([
        queryClient.invalidateQueries({ queryKey: ['admin'] }),
        queryClient.invalidateQueries({ queryKey: ['prestadores'] }),
        queryClient.invalidateQueries({ queryKey: ['busca'] }),
        queryClient.invalidateQueries({ queryKey: ['avaliacoes'] }),
        queryClient.invalidateQueries({ queryKey: ['favoritos'] }),
      ]),
  })
}
