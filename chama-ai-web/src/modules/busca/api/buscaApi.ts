import { httpClient } from '../../../shared/api/httpClient'
import type { Page } from '../../../shared/types/api'
import type { PrestadorResumo } from '../../prestador'
import type { ParametrosBuscaPrestadores } from '../types'

export async function buscarPrestadores(parametros: ParametrosBuscaPrestadores) {
  const parametrosPreenchidos = Object.fromEntries(
    Object.entries(parametros).filter(([, valor]) => valor !== null && valor !== ''),
  )
  const { data } = await httpClient.get<Page<PrestadorResumo>>('/prestadores', {
    params: parametrosPreenchidos,
    publica: true,
  })
  return data
}
