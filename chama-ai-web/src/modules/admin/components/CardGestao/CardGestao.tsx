import type { ReactNode } from 'react'
import { Card, Corpo, Identificacao, Rodape, Subtitulo, Titulo, Topo } from './CardGestaoStyles'

interface CardGestaoProps {
  midia: ReactNode
  titulo: string
  subtitulo?: ReactNode
  selo?: ReactNode
  acoes?: ReactNode
  children?: ReactNode
}

export function CardGestao({ midia, titulo, subtitulo, selo, acoes, children }: CardGestaoProps) {
  return (
    <Card>
      <Topo>
        {midia}
        <Identificacao>
          <Titulo variant="h5" component="h3">
            {titulo}
          </Titulo>
          {subtitulo && <Subtitulo variant="body2">{subtitulo}</Subtitulo>}
        </Identificacao>
        {selo}
      </Topo>
      {children && <Corpo>{children}</Corpo>}
      {acoes && <Rodape>{acoes}</Rodape>}
    </Card>
  )
}
