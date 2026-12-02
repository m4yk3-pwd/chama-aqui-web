import { formatarMoeda } from '../../../../shared/utils/formatacao'
import type { ServicoPrestador } from '../../types'
import {
  CategoriaServico,
  DescricaoServico,
  Item,
  Lista,
  Preco,
  TituloServico,
  ValorPreco,
} from './ListaServicosStyles'

interface ListaServicosProps {
  servicos: ServicoPrestador[]
}

export function ListaServicos({ servicos }: ListaServicosProps) {
  return (
    <Lista>
      {servicos.map((servico) => (
        <Item key={servico.id}>
          <TituloServico variant="h5" component="h3">
            {servico.titulo}
          </TituloServico>
          <CategoriaServico variant="caption">{servico.categoriaNome}</CategoriaServico>
          {servico.descricao && <DescricaoServico variant="body2">{servico.descricao}</DescricaoServico>}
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
        </Item>
      ))}
    </Lista>
  )
}
