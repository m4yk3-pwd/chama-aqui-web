import { useNavigate } from 'react-router'
import { EstadoErro } from '../../../../shared/components/EstadoErro/EstadoErro'
import { EstadoVazio } from '../../../../shared/components/EstadoVazio/EstadoVazio'
import { IndicadorCarregando } from '../../../../shared/components/IndicadorCarregando/IndicadorCarregando'
import { Icon } from '../../../../theme'
import { useCategorias } from '../../../categoria'
import { BotaoFavorito } from '../../../favorito'
import { ListaPrestadores } from '../../../prestador'
import { BarraBusca } from '../../components/BarraBusca/BarraBusca'
import { GradeCategorias } from '../../components/GradeCategorias/GradeCategorias'
import { montarUrlBusca } from '../../hooks/useFiltrosBusca'
import { usePrestadoresBusca } from '../../hooks/usePrestadoresBusca'
import type { BarraBuscaFormulario } from '../../schemas/barraBuscaSchema'
import {
  CabecalhoSecao,
  ConteudoHero,
  Diferenciais,
  Diferencial,
  Hero,
  LinkVerTodos,
  Secao,
  SubtituloHero,
  TituloHero,
  TituloSecao,
} from './InicioStyles'

const QUANTIDADE_BEM_AVALIADOS = 4

export function Inicio() {
  const navigate = useNavigate()
  const categorias = useCategorias()
  const bemAvaliados = usePrestadoresBusca(
    { ordenacao: 'AVALIACAO' },
    { tamanhoPagina: QUANTIDADE_BEM_AVALIADOS },
  )

  const aoBuscar = (valores: BarraBuscaFormulario) => navigate(montarUrlBusca(valores))

  return (
    <>
      <Hero>
        <ConteudoHero>
          <TituloHero variant="h1">Encontre quem resolve perto de você.</TituloHero>
          <SubtituloHero>Profissionais de confiança, da sua cidade.</SubtituloHero>
          <BarraBusca valoresIniciais={{ termo: '', cidade: null }} aoBuscar={aoBuscar} />
          <Diferenciais>
            <Diferencial variant="body2" component="li">
              <Icon name="cidade" size="sm" />
              Da sua cidade
            </Diferencial>
            <Diferencial variant="body2" component="li">
              <Icon name="avaliacao" size="sm" />
              Avaliados por clientes
            </Diferencial>
          </Diferenciais>
        </ConteudoHero>
      </Hero>

      <Secao aria-labelledby="titulo-categorias">
        <TituloSecao variant="h3" component="h2" id="titulo-categorias">
          Categorias
        </TituloSecao>
        {categorias.isPending ? (
          <IndicadorCarregando rotulo="Carregando categorias" />
        ) : categorias.isError ? (
          <EstadoErro erro={categorias.error} aoTentarNovamente={() => categorias.refetch()} />
        ) : categorias.data.length === 0 ? (
          <EstadoVazio titulo="Nenhuma categoria disponível no momento." icone="categorias" />
        ) : (
          <GradeCategorias categorias={categorias.data} />
        )}
      </Secao>

      <Secao aria-labelledby="titulo-bem-avaliados">
        <CabecalhoSecao>
          <TituloSecao variant="h3" component="h2" id="titulo-bem-avaliados">
            Bem avaliados
          </TituloSecao>
          <LinkVerTodos to={montarUrlBusca({ ordenacao: 'AVALIACAO' })}>
            Ver todos
            <Icon name="setaDireita" size="sm" />
          </LinkVerTodos>
        </CabecalhoSecao>
        {bemAvaliados.isPending ? (
          <IndicadorCarregando rotulo="Carregando profissionais" />
        ) : bemAvaliados.isError ? (
          <EstadoErro erro={bemAvaliados.error} aoTentarNovamente={() => bemAvaliados.refetch()} />
        ) : bemAvaliados.data.content.length === 0 ? (
          <EstadoVazio
            titulo="Ainda não há profissionais cadastrados."
            descricao="Assim que os primeiros prestadores completarem o perfil, eles aparecem aqui."
            icone="comunidade"
          />
        ) : (
          <ListaPrestadores
            prestadores={bemAvaliados.data.content}
            rotulo="Profissionais bem avaliados"
            acaoDoPrestador={(prestador) => (
              <BotaoFavorito prestadorId={prestador.id} nomeProfissional={prestador.nomeProfissional} />
            )}
          />
        )}
      </Secao>
    </>
  )
}
