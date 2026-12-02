import type { ReactNode } from 'react'
import { Icon, type IconName } from '../../../theme'
import { Container, Descricao, FundoIcone, Titulo } from './EstadoVazioStyles'

interface EstadoVazioProps {
  titulo: string
  descricao?: string
  icone?: IconName
  acao?: ReactNode
  papel?: 'status' | 'alert'
}

export function EstadoVazio({
  titulo,
  descricao,
  icone = 'semResultados',
  acao,
  papel = 'status',
}: EstadoVazioProps) {
  return (
    <Container role={papel}>
      <FundoIcone>
        <Icon name={icone} size="lg" />
      </FundoIcone>
      <Titulo variant="h4" component="p">
        {titulo}
      </Titulo>
      {descricao && <Descricao variant="body2">{descricao}</Descricao>}
      {acao}
    </Container>
  )
}
