import { useState } from 'react'
import { Button, Tab, Tabs } from '@mui/material'
import { Link, useLocation, useNavigate, useParams, useSearchParams } from 'react-router'
import { interpretarErroApi } from '../../../../shared/api/erroApi'
import { EstadoErro } from '../../../../shared/components/EstadoErro/EstadoErro'
import { EstadoVazio } from '../../../../shared/components/EstadoVazio/EstadoVazio'
import { IndicadorCarregando } from '../../../../shared/components/IndicadorCarregando/IndicadorCarregando'
import { Paginacao } from '../../../../shared/components/Paginacao/Paginacao'
import { Icon } from '../../../../theme'
import { ListaAvaliacoes, useAvaliacoesPrestador } from '../../../avaliacao'
import { CabecalhoPerfil } from '../../components/CabecalhoPerfil/CabecalhoPerfil'
import { GaleriaFotos } from '../../components/GaleriaFotos/GaleriaFotos'
import { ListaServicos } from '../../components/ListaServicos/ListaServicos'
import { SobrePrestador } from '../../components/SobrePrestador/SobrePrestador'
import { usePerfilPrestador } from '../../hooks/usePerfilPrestador'
import { AreaAbas, BotaoVoltar, Pagina, PainelAba } from './PerfilPublicoStyles'

const ABAS = ['sobre', 'servicos', 'avaliacoes', 'fotos'] as const
type Aba = (typeof ABAS)[number]

const STATUS_NAO_ENCONTRADO = 404

export function PerfilPublico() {
  const { id = '' } = useParams()
  const location = useLocation()
  const navigate = useNavigate()
  const [parametros, setParametros] = useSearchParams()
  const [paginaAvaliacoes, setPaginaAvaliacoes] = useState(0)
  const perfil = usePerfilPrestador(id)
  const avaliacoes = useAvaliacoesPrestador(id, paginaAvaliacoes)

  const aba: Aba = ABAS.find((opcao) => opcao === parametros.get('aba')) ?? 'sobre'
  const temHistorico = location.key !== 'default'

  const mudarAba = (novaAba: Aba) =>
    setParametros(novaAba === 'sobre' ? {} : { aba: novaAba }, { replace: true })

  const voltar = () => (temHistorico ? navigate(-1) : navigate('/buscar'))

  const conteudo = () => {
    if (perfil.isPending) {
      return <IndicadorCarregando rotulo="Carregando perfil" />
    }

    if (perfil.isError) {
      if (interpretarErroApi(perfil.error).status === STATUS_NAO_ENCONTRADO) {
        return (
          <EstadoVazio
            icone="prestadorNaoEncontrado"
            titulo="Prestador não encontrado"
            descricao="Este perfil pode ter sido removido ou não está mais disponível."
            acao={
              <Button component={Link} to="/buscar">
                Buscar outros profissionais
              </Button>
            }
          />
        )
      }
      return <EstadoErro erro={perfil.error} aoTentarNovamente={() => perfil.refetch()} />
    }

    const dados = perfil.data

    const painel = () => {
      switch (aba) {
        case 'sobre':
          return <SobrePrestador perfil={dados} />
        case 'servicos':
          return dados.servicos.length === 0 ? (
            <EstadoVazio
              icone="servicos"
              titulo="Nenhum serviço cadastrado"
              descricao="Entre em contato para combinar o serviço e o preço."
            />
          ) : (
            <ListaServicos servicos={dados.servicos} />
          )
        case 'avaliacoes':
          if (avaliacoes.isPending) {
            return <IndicadorCarregando rotulo="Carregando avaliações" />
          }
          if (avaliacoes.isError) {
            return <EstadoErro erro={avaliacoes.error} aoTentarNovamente={() => avaliacoes.refetch()} />
          }
          if (avaliacoes.data.content.length === 0) {
            return (
              <EstadoVazio
                icone="avaliacao"
                titulo="Ainda sem avaliações"
                descricao="As avaliações aparecem aqui depois que os clientes concluem um serviço."
              />
            )
          }
          return (
            <>
              <ListaAvaliacoes avaliacoes={avaliacoes.data.content} />
              <Paginacao
                pagina={avaliacoes.data.page.number}
                totalPaginas={avaliacoes.data.page.totalPages}
                aoMudar={setPaginaAvaliacoes}
              />
            </>
          )
        case 'fotos':
          return dados.fotos.length === 0 ? (
            <EstadoVazio icone="fotos" titulo="Nenhuma foto publicada" />
          ) : (
            <GaleriaFotos fotos={dados.fotos} nomeProfissional={dados.nomeProfissional} />
          )
      }
    }

    const rotulos: Record<Aba, string> = {
      sobre: 'Sobre',
      servicos: `Serviços (${dados.servicos.length})`,
      avaliacoes: `Avaliações (${dados.totalAvaliacoes})`,
      fotos: `Fotos (${dados.fotos.length})`,
    }

    return (
      <>
        <CabecalhoPerfil perfil={dados} />
        <AreaAbas>
          <Tabs
            value={aba}
            onChange={(_, novaAba: Aba) => mudarAba(novaAba)}
            variant="scrollable"
            allowScrollButtonsMobile
            aria-label="Seções do perfil"
          >
            {ABAS.map((opcao) => (
              <Tab
                key={opcao}
                value={opcao}
                label={rotulos[opcao]}
                id={`aba-${opcao}`}
                aria-controls={`painel-${opcao}`}
              />
            ))}
          </Tabs>
        </AreaAbas>
        <PainelAba role="tabpanel" id={`painel-${aba}`} aria-labelledby={`aba-${aba}`}>
          {painel()}
        </PainelAba>
      </>
    )
  }

  return (
    <Pagina>
      <BotaoVoltar variant="text" onClick={voltar} startIcon={<Icon name="chevronEsquerda" size="sm" />}>
        {temHistorico ? 'Voltar' : 'Buscar profissionais'}
      </BotaoVoltar>
      {conteudo()}
    </Pagina>
  )
}
