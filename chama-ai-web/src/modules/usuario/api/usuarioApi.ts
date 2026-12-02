import { httpClient } from '../../../shared/api/httpClient'
import type { MinhaConta } from '../types'

export async function obterMinhaConta() {
  const { data } = await httpClient.get<MinhaConta>('/usuarios/me')
  return data
}
