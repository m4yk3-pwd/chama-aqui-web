import { Pagination } from '@mui/material'
import { Container } from './PaginacaoStyles'

interface PaginacaoProps {
  pagina: number
  totalPaginas: number
  aoMudar: (pagina: number) => void
}

function rotuloItem(tipo: string, pagina: number | null, selecionada: boolean) {
  if (tipo === 'page') {
    return selecionada ? `Página ${pagina}, atual` : `Ir para a página ${pagina}`
  }
  const rotulos: Record<string, string> = {
    first: 'Primeira página',
    last: 'Última página',
    next: 'Próxima página',
    previous: 'Página anterior',
  }
  return rotulos[tipo] ?? ''
}

export function Paginacao({ pagina, totalPaginas, aoMudar }: PaginacaoProps) {
  if (totalPaginas <= 1) {
    return null
  }

  return (
    <Container aria-label="Paginação">
      <Pagination
        count={totalPaginas}
        page={pagina + 1}
        onChange={(_, novaPagina) => aoMudar(novaPagina - 1)}
        color="primary"
        shape="rounded"
        siblingCount={0}
        getItemAriaLabel={rotuloItem}
      />
    </Container>
  )
}
