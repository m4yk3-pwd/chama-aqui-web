import { Button } from '@mui/material'
import { formatarMoeda } from '../../../../shared/utils/formatacao'
import type { ServicoPrestador } from '../../types'
import {
  CategoriaServico,
  DescricaoServico,
  Item,
  Lista,
  Preco,
  RodapeServico,
  TituloServico,
  ValorPreco,
} from './ListaServicosStyles'

interface ListaServicosProps {
  servicos: ServicoPrestador[]
  aoSolicitar?: (servicoId: string) => void
}

export function ListaServicos({ servicos, aoSolicitar }: ListaServicosProps) {
  return (
    <Lista>
      {servicos.map((servico) => (
        <Item key={servico.id}>
          <TituloServico variant="h5" component="h3">
            {servico.titulo}
          </TituloServico>
          <CategoriaServico variant="caption">{servico.categoriaNome}</CategoriaServico>
          {servico.descricao && <DescricaoServico variant="body2">{servico.descricao}</DescricaoServico>}
          <RodapeServico>
            <Preco variant="body2">
              {servico.precoAPartirDe === null ? (
                'Preço a combinar'
              ) : (
                <>
                  A partir de <ValorPreco>{formatarMoeda(servico.precoAPartirDe)}</ValorPreco>
                  {servico.unidadePreco && ` ${servico.unidadePreco}`}
                </>
              )}
            </Preco>
            {aoSolicitar && (
              <Button
                variant="outlined"
                size="small"
                onClick={() => aoSolicitar(servico.id)}
                aria-label={`Solicitar ${servico.titulo}`}
              >
                Solicitar
              </Button>
            )}
          </RodapeServico>
        </Item>
      ))}
    </Lista>
  )
}
