import { useId, type ReactNode } from 'react'
import { Cabecalho, Container, Descricao, Titulo } from './SecaoStyles'

interface SecaoProps {
  titulo: string
  descricao?: string
  perigo?: boolean
  children: ReactNode
}

export function Secao({ titulo, descricao, perigo = false, children }: SecaoProps) {
  const idTitulo = useId()

  return (
    <Container aria-labelledby={idTitulo} perigo={perigo}>
      <Cabecalho>
        <Titulo variant="h4" component="h2" id={idTitulo}>
          {titulo}
        </Titulo>
        {descricao && <Descricao variant="body2">{descricao}</Descricao>}
      </Cabecalho>
      {children}
    </Container>
  )
}
