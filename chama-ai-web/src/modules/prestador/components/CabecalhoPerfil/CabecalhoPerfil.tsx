import type { ReactNode } from 'react'
import { Chip } from '@mui/material'
import { AvatarIniciais } from '../../../../shared/components/AvatarIniciais/AvatarIniciais'
import { NotaEstrelas } from '../../../../shared/components/NotaEstrelas/NotaEstrelas'
import { Icon } from '../../../../theme'
import type { PerfilPrestador } from '../../types'
import {
  AreaAcao,
  Cabecalho,
  Capa,
  Categorias,
  Conteudo,
  ItemResumo,
  MolduraFoto,
  Nome,
  Resumo,
} from './CabecalhoPerfilStyles'

interface CabecalhoPerfilProps {
  perfil: PerfilPrestador
  acao?: ReactNode
}

function descreverExperiencia(anos: number) {
  if (anos === 0) {
    return 'Menos de 1 ano de experiência'
  }
  return anos === 1 ? '1 ano de experiência' : `${anos} anos de experiência`
}

export function CabecalhoPerfil({ perfil, acao }: CabecalhoPerfilProps) {
  return (
    <Cabecalho>
      <Capa />
      <Conteudo>
        <MolduraFoto>
          <AvatarIniciais nome={perfil.nomeProfissional} fotoUrl={perfil.fotoUrl} tamanho="xl" />
        </MolduraFoto>
        <Nome variant="h2" component="h1">
          {perfil.nomeProfissional}
        </Nome>
        <Categorias aria-label="Categorias">
          {perfil.categorias.map((categoria) => (
            <li key={categoria.id}>
              <Chip label={categoria.nome} color="primary" size="small" />
            </li>
          ))}
        </Categorias>
        <Resumo>
          <ItemResumo>
            <NotaEstrelas nota={perfil.notaMedia} totalAvaliacoes={perfil.totalAvaliacoes} />
          </ItemResumo>
          <ItemResumo>
            <Icon name="cidade" size="sm" />
            {perfil.cidade.nome} · {perfil.cidade.uf}
          </ItemResumo>
          {perfil.anosExperiencia !== null && (
            <ItemResumo>
              <Icon name="experiencia" size="sm" />
              {descreverExperiencia(perfil.anosExperiencia)}
            </ItemResumo>
          )}
        </Resumo>
        {acao && <AreaAcao>{acao}</AreaAcao>}
      </Conteudo>
    </Cabecalho>
  )
}
