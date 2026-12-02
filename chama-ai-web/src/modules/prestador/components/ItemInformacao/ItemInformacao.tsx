import type { ReactNode } from 'react'
import { Icon, type IconName } from '../../../../theme'
import { Informacao, RotuloInformacao, ValorInformacao } from './ItemInformacaoStyles'

interface ItemInformacaoProps {
  icone: IconName
  rotulo: string
  children: ReactNode
}

export function ItemInformacao({ icone, rotulo, children }: ItemInformacaoProps) {
  return (
    <Informacao>
      <RotuloInformacao>
        <Icon name={icone} size="sm" color="primary" />
        {rotulo}
      </RotuloInformacao>
      <ValorInformacao>{children}</ValorInformacao>
    </Informacao>
  )
}
