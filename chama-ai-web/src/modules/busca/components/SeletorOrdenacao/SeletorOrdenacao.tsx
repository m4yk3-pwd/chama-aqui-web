import { TextField } from '@mui/material'
import { ORDENACOES_DISPONIVEIS } from '../../hooks/useFiltrosBusca'
import type { OrdenacaoBusca } from '../../types'
import { Container } from './SeletorOrdenacaoStyles'

const ROTULO_ORDENACAO: Record<OrdenacaoBusca, string> = {
  AVALIACAO: 'Melhor avaliados',
  PRECO: 'Menor preço',
  DISTANCIA: 'Mais próximos',
  NOME: 'Nome (A–Z)',
}

const ORDENACAO_PADRAO: OrdenacaoBusca = 'AVALIACAO'

interface SeletorOrdenacaoProps {
  valor: OrdenacaoBusca | null
  aoMudar: (ordenacao: OrdenacaoBusca) => void
}

export function SeletorOrdenacao({ valor, aoMudar }: SeletorOrdenacaoProps) {
  return (
    <Container>
      <TextField
        select
        label="Ordenar por"
        value={valor ?? ORDENACAO_PADRAO}
        onChange={(evento) => {
          const ordenacao = ORDENACOES_DISPONIVEIS.find((opcao) => opcao === evento.target.value)
          if (ordenacao) {
            aoMudar(ordenacao)
          }
        }}
        slotProps={{ select: { native: true }, inputLabel: { shrink: true } }}
      >
        {ORDENACOES_DISPONIVEIS.map((ordenacao) => (
          <option key={ordenacao} value={ordenacao}>
            {ROTULO_ORDENACAO[ordenacao]}
          </option>
        ))}
      </TextField>
    </Container>
  )
}
