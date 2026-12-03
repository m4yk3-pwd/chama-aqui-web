import type { ReactNode } from 'react'
import type { PrestadorResumo } from '../../types'
import { CardPrestador } from '../CardPrestador/CardPrestador'
import { Item, Lista } from './ListaPrestadoresStyles'

interface ListaPrestadoresProps {
  prestadores: PrestadorResumo[]
  rotulo: string
  acaoDoPrestador?: (prestador: PrestadorResumo) => ReactNode
}

export function ListaPrestadores({ prestadores, rotulo, acaoDoPrestador }: ListaPrestadoresProps) {
  return (
    <Lista aria-label={rotulo}>
      {prestadores.map((prestador) => (
        <Item key={prestador.id}>
          <CardPrestador prestador={prestador} acao={acaoDoPrestador?.(prestador)} />
        </Item>
      ))}
    </Lista>
  )
}
