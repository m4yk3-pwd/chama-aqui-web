import type { ReactNode } from 'react'
import { Button } from '@mui/material'
import { Icon } from '../../../../theme'
import { Container, Dica, Erro, Itens, Rodape, Vazio } from './ListaEditavelStyles'

interface ListaEditavelProps {
  rotulo: string
  quantidade: number
  maximo: number
  rotuloAdicionar: string
  aoAdicionar: () => void
  vazio: string
  erro?: string
  bloqueioAdicionar?: string
  children: ReactNode
}

export function ListaEditavel({
  rotulo,
  quantidade,
  maximo,
  rotuloAdicionar,
  aoAdicionar,
  vazio,
  erro,
  bloqueioAdicionar,
  children,
}: ListaEditavelProps) {
  const limiteAtingido = quantidade >= maximo

  return (
    <Container>
      {quantidade === 0 ? <Vazio variant="body2">{vazio}</Vazio> : <Itens aria-label={rotulo}>{children}</Itens>}
      {erro && (
        <Erro variant="caption" role="alert">
          {erro}
        </Erro>
      )}
      <Rodape>
        <Button
          variant="outlined"
          size="small"
          onClick={aoAdicionar}
          disabled={limiteAtingido || !!bloqueioAdicionar}
          startIcon={<Icon name="adicionar" size="sm" />}
        >
          {rotuloAdicionar}
        </Button>
        <Dica variant="caption">
          {bloqueioAdicionar ?? (limiteAtingido ? `Limite de ${maximo} atingido.` : `${quantidade} de ${maximo}`)}
        </Dica>
      </Rodape>
    </Container>
  )
}
