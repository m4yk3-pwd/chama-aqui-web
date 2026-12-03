import { useState } from 'react'
import { Button, Drawer, IconButton, Typography, useMediaQuery } from '@mui/material'
import { useTheme } from '@mui/material/styles'
import { EstadoErro } from '../../../../shared/components/EstadoErro/EstadoErro'
import { EstadoVazio } from '../../../../shared/components/EstadoVazio/EstadoVazio'
import { IndicadorCarregando } from '../../../../shared/components/IndicadorCarregando/IndicadorCarregando'
import { Paginacao } from '../../../../shared/components/Paginacao/Paginacao'
import { Icon } from '../../../../theme'
import { useCategorias } from '../../../categoria'
import { BotaoFavorito } from '../../../favorito'
import { ListaPrestadores } from '../../../prestador'
import { BarraBusca } from '../../components/BarraBusca/BarraBusca'
import { FiltrosBusca } from '../../components/FiltrosBusca/FiltrosBusca'
import { SeletorOrdenacao } from '../../components/SeletorOrdenacao/SeletorOrdenacao'
import { useFiltrosBusca } from '../../hooks/useFiltrosBusca'
import { usePrestadoresBusca } from '../../hooks/usePrestadoresBusca'
import type { FiltrosBusca as ValoresFiltros } from '../../types'
import {
  AcoesResultados,
  AreaResultados,
  CabecalhoGaveta,
  CabecalhoResultados,
  ConteudoGaveta,
  Contagem,
  Corpo,
  PainelFiltros,
  Resultados,
  TituloResultados,
  TopoBusca,
} from './ResultadosBuscaStyles'

function contarFiltrosAtivos(filtros: ValoresFiltros) {
  return [filtros.categoriaId, filtros.notaMinima, filtros.precoMaximo, filtros.dia, filtros.horario].filter(
    (valor) => valor !== null,
  ).length
}

function descreverTotal(total: number) {
  if (total === 0) {
    return 'Nenhum profissional encontrado'
  }
  return total === 1 ? '1 profissional encontrado' : `${total} profissionais encontrados`
}

export function ResultadosBusca() {
  const theme = useTheme()
  const telaLarga = useMediaQuery(theme.breakpoints.up('md'))
  const [gavetaAberta, setGavetaAberta] = useState(false)
  const { filtros, pagina, aplicarFiltros, mudarPagina, limparFiltros } = useFiltrosBusca()
  const categorias = useCategorias()
  const busca = usePrestadoresBusca(filtros, { pagina })

  const filtrosAtivos = contarFiltrosAtivos(filtros)
  const categoriaSelecionada = categorias.data?.find((categoria) => categoria.id === filtros.categoriaId)
  const titulo = filtros.termo
    ? `Resultados para “${filtros.termo}”`
    : (categoriaSelecionada?.nome ?? 'Profissionais')
  const chaveFiltros = JSON.stringify(filtros)

  const aoAplicarFiltros = (alteracoes: Partial<ValoresFiltros>) => {
    aplicarFiltros(alteracoes)
    setGavetaAberta(false)
  }

  const aoLimparFiltros = () => {
    limparFiltros()
    setGavetaAberta(false)
  }

  const aoMudarPagina = (novaPagina: number) => {
    mudarPagina(novaPagina)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const formularioFiltros = (
    <FiltrosBusca
      key={chaveFiltros}
      valores={filtros}
      categorias={categorias.data ?? []}
      aoAplicar={aoAplicarFiltros}
      aoLimpar={aoLimparFiltros}
    />
  )

  return (
    <>
      <TopoBusca>
        <BarraBusca
          key={`${filtros.termo}|${filtros.cidade?.id ?? ''}`}
          valoresIniciais={{ termo: filtros.termo, cidade: filtros.cidade }}
          aoBuscar={(valores) => aplicarFiltros(valores)}
        />
      </TopoBusca>

      <Corpo>
        {telaLarga && (
          <PainelFiltros aria-labelledby="titulo-filtros">
            <Typography variant="h4" component="h2" id="titulo-filtros">
              Filtros
            </Typography>
            {formularioFiltros}
          </PainelFiltros>
        )}

        <AreaResultados aria-labelledby="titulo-resultados">
          <CabecalhoResultados>
            <div>
              <TituloResultados variant="h2" component="h1" id="titulo-resultados">
                {titulo}
              </TituloResultados>
              <Contagem variant="body2" aria-live="polite">
                {busca.data ? descreverTotal(busca.data.page.totalElements) : ' '}
              </Contagem>
            </div>
            <AcoesResultados>
              {!telaLarga && (
                <Button
                  variant="outlined"
                  onClick={() => setGavetaAberta(true)}
                  startIcon={<Icon name="filtros" size="sm" />}
                  aria-haspopup="dialog"
                >
                  {filtrosAtivos > 0 ? `Filtros (${filtrosAtivos})` : 'Filtros'}
                </Button>
              )}
              <SeletorOrdenacao
                valor={filtros.ordenacao}
                aoMudar={(ordenacao) => aplicarFiltros({ ordenacao })}
              />
            </AcoesResultados>
          </CabecalhoResultados>

          {busca.isPending ? (
            <IndicadorCarregando rotulo="Buscando profissionais" />
          ) : busca.isError ? (
            <EstadoErro erro={busca.error} aoTentarNovamente={() => busca.refetch()} />
          ) : busca.data.content.length === 0 ? (
            <EstadoVazio
              titulo="Nenhum profissional encontrado"
              descricao="Tente outro termo, outra cidade ou remova alguns filtros."
              acao={
                filtrosAtivos > 0 && (
                  <Button variant="outlined" onClick={aoLimparFiltros}>
                    Limpar filtros
                  </Button>
                )
              }
            />
          ) : (
            <Resultados aria-busy={busca.isFetching} carregando={busca.isPlaceholderData}>
              <ListaPrestadores
                prestadores={busca.data.content}
                rotulo="Profissionais encontrados"
                acaoDoPrestador={(prestador) => (
                  <BotaoFavorito prestadorId={prestador.id} nomeProfissional={prestador.nomeProfissional} />
                )}
              />
              <Paginacao
                pagina={busca.data.page.number}
                totalPaginas={busca.data.page.totalPages}
                aoMudar={aoMudarPagina}
              />
            </Resultados>
          )}
        </AreaResultados>
      </Corpo>

      {!telaLarga && (
        <Drawer
          anchor="bottom"
          open={gavetaAberta}
          onClose={() => setGavetaAberta(false)}
          slotProps={{ paper: { role: 'dialog', 'aria-labelledby': 'titulo-gaveta-filtros' } }}
        >
          <ConteudoGaveta>
            <CabecalhoGaveta>
              <Typography variant="h4" component="h2" id="titulo-gaveta-filtros">
                Filtros
              </Typography>
              <IconButton onClick={() => setGavetaAberta(false)} aria-label="Fechar filtros">
                <Icon name="fechar" />
              </IconButton>
            </CabecalhoGaveta>
            {formularioFiltros}
          </ConteudoGaveta>
        </Drawer>
      )}
    </>
  )
}
