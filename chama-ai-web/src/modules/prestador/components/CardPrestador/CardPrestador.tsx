import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { AvatarIniciais } from '../../../../shared/components/AvatarIniciais/AvatarIniciais'
import { NotaEstrelas } from '../../../../shared/components/NotaEstrelas/NotaEstrelas'
import { formatarMoeda } from '../../../../shared/utils/formatacao'
import { Icon } from '../../../../theme'
import type { PrestadorResumo } from '../../types'
import {
  AreaAcao,
  BotaoVerPerfil,
  Card,
  Categorias,
  Detalhes,
  Identificacao,
  Localizacao,
  Nome,
  Preco,
  ValorPreco,
  Rodape,
  Topo,
} from './CardPrestadorStyles'

interface CardPrestadorProps {
  prestador: PrestadorResumo
  acao?: ReactNode
}

export function CardPrestador({ prestador, acao }: CardPrestadorProps) {
  const { id, nomeProfissional, fotoUrl, cidade, notaMedia, totalAvaliacoes, categorias, menorPreco } =
    prestador

  return (
    <Card>
      <Topo>
        <AvatarIniciais nome={nomeProfissional} fotoUrl={fotoUrl} />
        <Identificacao>
          <Nome variant="h5" component="h3">
            {nomeProfissional}
          </Nome>
          <Categorias variant="body2">{categorias.join(' · ')}</Categorias>
        </Identificacao>
        {acao && <AreaAcao>{acao}</AreaAcao>}
      </Topo>
      <Detalhes>
        <NotaEstrelas nota={notaMedia} totalAvaliacoes={totalAvaliacoes} />
        <Localizacao variant="body2">
          <Icon name="cidade" size="sm" />
          {cidade.nome} · {cidade.uf}
        </Localizacao>
      </Detalhes>
      <Rodape>
        <Preco variant="body2">
          {menorPreco === null ? (
            'Preço a combinar'
          ) : (
            <>
              A partir de <ValorPreco>{formatarMoeda(menorPreco)}</ValorPreco>
            </>
          )}
        </Preco>
        <BotaoVerPerfil
          size="small"
          color="secondary"
          component={Link}
          to={`/prestadores/${id}`}
          aria-label={`Ver perfil de ${nomeProfissional}`}
        >
          Ver perfil
        </BotaoVerPerfil>
      </Rodape>
    </Card>
  )
}
