import { Button } from '@mui/material'
import { Link, useSearchParams } from 'react-router'
import { EstadoErro } from '../../../../shared/components/EstadoErro/EstadoErro'
import { EstadoVazio } from '../../../../shared/components/EstadoVazio/EstadoVazio'
import { IndicadorCarregando } from '../../../../shared/components/IndicadorCarregando/IndicadorCarregando'
import { Paginacao } from '../../../../shared/components/Paginacao/Paginacao'
import { ListaPrestadores } from '../../../prestador'
import { BotaoFavorito } from '../../components/BotaoFavorito/BotaoFavorito'
import { useFavoritos } from '../../hooks/useFavoritos'
import { Cabecalho, Contagem, Conteudo, Pagina, Titulo } from './FavoritosStyles'

function descreverTotal(total: number) {
  return total === 1 ? '1 profissional salvo' : `${total} profissionais salvos`
}

export function Favoritos() {
  const [parametros, setParametros] = useSearchParams()
  const pagina = Math.max(0, Math.floor(Number(parametros.get('pagina')) || 1) - 1)
  const favoritos = useFavoritos(pagina)

  const mudarPagina = (novaPagina: number) => {
    setParametros(novaPagina > 0 ? { pagina: String(novaPagina + 1) } : {})
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const conteudo = () => {
    if (favoritos.isPending) {
      return <IndicadorCarregando rotulo="Carregando seus favoritos" />
    }

    if (favoritos.isError) {
      return <EstadoErro erro={favoritos.error} aoTentarNovamente={() => favoritos.refetch()} />
    }

    const { content, page } = favoritos.data

    if (content.length === 0) {
      if (page.number > 0) {
        return (
          <EstadoVazio
            icone="favorito"
            titulo="Não há mais favoritos nesta página"
            acao={<Button onClick={() => mudarPagina(page.totalPages > 0 ? page.totalPages - 1 : 0)}>Ver favoritos</Button>}
          />
        )
      }
      return (
        <EstadoVazio
          icone="favorito"
          titulo="Você ainda não tem favoritos"
          descricao="Toque no coração de um profissional para encontrá-lo aqui depois."
          acao={
            <Button component={Link} to="/buscar">
              Buscar profissionais
            </Button>
          }
        />
      )
    }

    return (
      <>
        <ListaPrestadores
          prestadores={content.map((favorito) => favorito.prestador)}
          rotulo="Profissionais favoritos"
          acaoDoPrestador={(prestador) => (
            <BotaoFavorito prestadorId={prestador.id} nomeProfissional={prestador.nomeProfissional} />
          )}
        />
        <Paginacao pagina={page.number} totalPaginas={page.totalPages} aoMudar={mudarPagina} />
      </>
    )
  }

  return (
    <Pagina>
      <Cabecalho>
        <Titulo variant="h2" component="h1">
          Meus favoritos
        </Titulo>
        <Contagem variant="body2" aria-live="polite">
          {favoritos.data && favoritos.data.page.totalElements > 0
            ? descreverTotal(favoritos.data.page.totalElements)
            : ' '}
        </Contagem>
      </Cabecalho>
      <Conteudo aria-busy={favoritos.isFetching} carregando={favoritos.isPlaceholderData}>
        {conteudo()}
      </Conteudo>
    </Pagina>
  )
}
