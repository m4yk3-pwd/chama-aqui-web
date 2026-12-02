import { CircularProgress } from '@mui/material'
import { Container } from './IndicadorCarregandoStyles'

interface IndicadorCarregandoProps {
  rotulo?: string
}

export function IndicadorCarregando({ rotulo = 'Carregando' }: IndicadorCarregandoProps) {
  return (
    <Container role="status">
      <CircularProgress aria-label={rotulo} />
    </Container>
  )
}
