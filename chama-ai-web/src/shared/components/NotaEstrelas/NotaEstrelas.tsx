import { formatarNota } from '../../utils/formatacao'
import { Container, Estrela, Nota, Total } from './NotaEstrelasStyles'

interface NotaEstrelasProps {
  nota: number | null
  totalAvaliacoes: number
}

function descreverNota(nota: number | null, totalAvaliacoes: number) {
  if (nota === null || totalAvaliacoes === 0) {
    return 'Ainda sem avaliações'
  }
  const rotuloTotal = totalAvaliacoes === 1 ? 'avaliação' : 'avaliações'
  return `Nota ${formatarNota(nota)} de 5, ${totalAvaliacoes} ${rotuloTotal}`
}

export function NotaEstrelas({ nota, totalAvaliacoes }: NotaEstrelasProps) {
  return (
    <Container role="img" aria-label={descreverNota(nota, totalAvaliacoes)}>
      <Estrela name="avaliacao" size="sm" />
      {nota === null || totalAvaliacoes === 0 ? (
        <Total variant="body2">Novo</Total>
      ) : (
        <>
          <Nota variant="body2">{formatarNota(nota)}</Nota>
          <Total variant="body2">({totalAvaliacoes})</Total>
        </>
      )}
    </Container>
  )
}
