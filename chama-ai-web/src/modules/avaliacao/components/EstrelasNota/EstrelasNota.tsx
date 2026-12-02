import { Container, Estrela } from './EstrelasNotaStyles'

const NOTA_MAXIMA = 5

interface EstrelasNotaProps {
  nota: number
}

export function EstrelasNota({ nota }: EstrelasNotaProps) {
  return (
    <Container role="img" aria-label={`Nota ${nota} de ${NOTA_MAXIMA}`}>
      {Array.from({ length: NOTA_MAXIMA }, (_, indice) => (
        <Estrela key={indice} name="avaliacao" size="sm" preenchida={indice < nota} />
      ))}
    </Container>
  )
}
