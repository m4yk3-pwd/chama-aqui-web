import { CircularProgress } from '@mui/material'
import { Container } from './TelaCarregandoStyles'

export function TelaCarregando() {
  return (
    <Container>
      <CircularProgress aria-label="Carregando" />
    </Container>
  )
}
