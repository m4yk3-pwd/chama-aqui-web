import { useCallback, useMemo } from 'react'
import { useSearchParams } from 'react-router'
import type { DiaSemana } from '../../prestador'
import type { FiltrosBusca, OrdenacaoBusca } from '../types'

export const DIAS_SEMANA: readonly DiaSemana[] = [
  'DOMINGO',
  'SEGUNDA',
  'TERCA',
  'QUARTA',
  'QUINTA',
  'SEXTA',
  'SABADO',
]

export const ORDENACOES_DISPONIVEIS: readonly OrdenacaoBusca[] = ['AVALIACAO', 'PRECO', 'NOME']

export const FORMATO_HORARIO = /^([01]\d|2[0-3]):[0-5]\d$/

const CAMINHO_BUSCA = '/buscar'

function lerNumero(texto: string | null) {
  if (!texto) {
    return null
  }
  const numero = Number(texto)
  return Number.isFinite(numero) ? numero : null
}

function lerOpcao<T extends string>(texto: string | null, opcoes: readonly T[]) {
  return opcoes.find((opcao) => opcao === texto) ?? null
}

function lerFiltros(parametros: URLSearchParams): FiltrosBusca {
  const cidadeId = parametros.get('cidadeId')
  const cidadeNome = parametros.get('cidadeNome')
  const uf = parametros.get('uf')
  const horario = parametros.get('horario')

  return {
    termo: parametros.get('termo') ?? '',
    categoriaId: parametros.get('categoriaId'),
    cidade: cidadeId && cidadeNome && uf ? { id: cidadeId, nome: cidadeNome, uf } : null,
    notaMinima: lerNumero(parametros.get('notaMinima')),
    precoMaximo: lerNumero(parametros.get('precoMaximo')),
    dia: lerOpcao(parametros.get('dia'), DIAS_SEMANA),
    horario: horario && FORMATO_HORARIO.test(horario) ? horario : null,
    ordenacao: lerOpcao(parametros.get('ordenacao'), ORDENACOES_DISPONIVEIS),
  }
}

function montarParametros(filtros: Partial<FiltrosBusca>, pagina = 0) {
  const valores: Record<string, string | number | null | undefined> = {
    termo: filtros.termo?.trim(),
    categoriaId: filtros.categoriaId,
    cidadeId: filtros.cidade?.id,
    cidadeNome: filtros.cidade?.nome,
    uf: filtros.cidade?.uf,
    notaMinima: filtros.notaMinima,
    precoMaximo: filtros.precoMaximo,
    dia: filtros.dia,
    horario: filtros.horario,
    ordenacao: filtros.ordenacao,
    pagina: pagina > 0 ? pagina + 1 : null,
  }

  const parametros = new URLSearchParams()
  Object.entries(valores).forEach(([chave, valor]) => {
    if (valor !== null && valor !== undefined && valor !== '') {
      parametros.set(chave, String(valor))
    }
  })
  return parametros
}

export function montarUrlBusca(filtros: Partial<FiltrosBusca>) {
  const parametros = montarParametros(filtros).toString()
  return parametros ? `${CAMINHO_BUSCA}?${parametros}` : CAMINHO_BUSCA
}

export function useFiltrosBusca() {
  const [parametros, setParametros] = useSearchParams()
  const filtros = useMemo(() => lerFiltros(parametros), [parametros])
  const pagina = Math.max(0, Math.floor(lerNumero(parametros.get('pagina')) ?? 1) - 1)

  const aplicarFiltros = useCallback(
    (alteracoes: Partial<FiltrosBusca>) => setParametros(montarParametros({ ...filtros, ...alteracoes })),
    [filtros, setParametros],
  )

  const mudarPagina = useCallback(
    (novaPagina: number) => setParametros(montarParametros(filtros, novaPagina)),
    [filtros, setParametros],
  )

  const limparFiltros = useCallback(
    () => setParametros(montarParametros({ termo: filtros.termo, cidade: filtros.cidade })),
    [filtros, setParametros],
  )

  return { filtros, pagina, aplicarFiltros, mudarPagina, limparFiltros }
}
