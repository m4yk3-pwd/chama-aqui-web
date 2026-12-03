import { useId, type ReactNode } from 'react'
import { Cabecalho, Descricao, Secao, Titulo } from './SecaoContaStyles'

interface SecaoContaProps {
  titulo: string
  descricao?: string
  perigo?: boolean
  children: ReactNode
}

export function SecaoConta({ titulo, descricao, perigo = false, children }: SecaoContaProps) {
  const idTitulo = useId()

  return (
    <Secao aria-labelledby={idTitulo} perigo={perigo}>
      <Cabecalho>
        <Titulo variant="h4" component="h2" id={idTitulo}>
          {titulo}
        </Titulo>
        {descricao && <Descricao variant="body2">{descricao}</Descricao>}
      </Cabecalho>
      {children}
    </Secao>
  )
}
