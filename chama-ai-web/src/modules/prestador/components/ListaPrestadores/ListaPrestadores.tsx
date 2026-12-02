import type { PrestadorResumo } from '../../types'
import { CardPrestador } from '../CardPrestador/CardPrestador'
import { Item, Lista } from './ListaPrestadoresStyles'

interface ListaPrestadoresProps {
  prestadores: PrestadorResumo[]
  rotulo: string
}

export function ListaPrestadores({ prestadores, rotulo }: ListaPrestadoresProps) {
  return (
    <Lista aria-label={rotulo}>
      {prestadores.map((prestador) => (
        <Item key={prestador.id}>
          <CardPrestador prestador={prestador} />
        </Item>
      ))}
    </Lista>
  )
}
