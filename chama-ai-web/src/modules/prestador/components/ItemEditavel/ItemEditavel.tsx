import type { ReactNode } from 'react'
import { IconButton } from '@mui/material'
import { Icon } from '../../../../theme'
import { Cabecalho, Conteudo, Item, Titulo } from './ItemEditavelStyles'

interface ItemEditavelProps {
  titulo: string
  rotuloRemover: string
  aoRemover: () => void
  children: ReactNode
}

export function ItemEditavel({ titulo, rotuloRemover, aoRemover, children }: ItemEditavelProps) {
  return (
    <Item>
      <Cabecalho>
        <Titulo variant="subtitle2" component="p">
          {titulo}
        </Titulo>
        <IconButton size="small" color="error" onClick={aoRemover} aria-label={rotuloRemover}>
          <Icon name="excluir" size="sm" />
        </IconButton>
      </Cabecalho>
      <Conteudo>{children}</Conteudo>
    </Item>
  )
}
