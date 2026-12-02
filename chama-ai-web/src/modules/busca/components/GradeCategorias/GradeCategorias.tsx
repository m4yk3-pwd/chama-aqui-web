import { IconeCategoria, type Categoria } from '../../../categoria'
import { montarUrlBusca } from '../../hooks/useFiltrosBusca'
import { FundoIcone, Item, LinkCategoria, Lista, NomeCategoria } from './GradeCategoriasStyles'

interface GradeCategoriasProps {
  categorias: Categoria[]
}

export function GradeCategorias({ categorias }: GradeCategoriasProps) {
  return (
    <Lista>
      {categorias.map((categoria) => (
        <Item key={categoria.id}>
          <LinkCategoria
            to={montarUrlBusca({ categoriaId: categoria.id })}
            title={categoria.descricao ?? undefined}
          >
            <FundoIcone>
              <IconeCategoria categoria={categoria} size="lg" />
            </FundoIcone>
            <NomeCategoria variant="body2" component="span">
              {categoria.nome}
            </NomeCategoria>
          </LinkCategoria>
        </Item>
      ))}
    </Lista>
  )
}
