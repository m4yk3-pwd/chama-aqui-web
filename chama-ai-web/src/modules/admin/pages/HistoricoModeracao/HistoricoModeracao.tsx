import { EstadoErro } from '../../../../shared/components/EstadoErro/EstadoErro'
import { EstadoVazio } from '../../../../shared/components/EstadoVazio/EstadoVazio'
import { IndicadorCarregando } from '../../../../shared/components/IndicadorCarregando/IndicadorCarregando'
import { Paginacao } from '../../../../shared/components/Paginacao/Paginacao'
import { PainelAbas } from '../../../../shared/components/PainelAbas/PainelAbas'
import { useAbaPaginada } from '../../../../shared/hooks/useAbaPaginada'
import { formatarDataHora } from '../../../../shared/utils/formatacao'
import { Icon, type IconName } from '../../../../theme'
import { BotaoModeracao } from '../../components/BotaoModeracao/BotaoModeracao'
import { CardGestao } from '../../components/CardGestao/CardGestao'
import { MarcadorIcone } from '../../components/MarcadorIcone/MarcadorIcone'
import { useModeracoes } from '../../hooks/useModeracoes'
import {
  ROTULO_ACAO_MODERACAO,
  ROTULO_ALVO_MODERACAO,
  type AlvoModeracao,
  type ConteudoModeravel,
  type Moderacao,
} from '../../types'
import { LinkPerfil, Lista, Motivo, SemMotivo } from './HistoricoModeracaoStyles'

const ABAS = [
  { valor: 'todas', alvo: null, rotulo: 'Todas' },
  { valor: 'prestadores', alvo: 'PRESTADOR', rotulo: 'Prestadores' },
  { valor: 'avaliacoes', alvo: 'AVALIACAO', rotulo: 'Avaliações' },
  { valor: 'usuarios', alvo: 'USUARIO', rotulo: 'Contas' },
  { valor: 'categorias', alvo: 'CATEGORIA', rotulo: 'Categorias' },
] as const satisfies readonly { valor: string; alvo: AlvoModeracao | null; rotulo: string }[]

const ICONE_ALVO: Record<AlvoModeracao, IconName> = {
  USUARIO: 'usuarios',
  PRESTADOR: 'experiencia',
  AVALIACAO: 'avaliacao',
  CATEGORIA: 'categorias',
  PERMISSAO: 'administracao',
}

const DESCRICAO_REMOVIDO: Record<ConteudoModeravel, string> = {
  PRESTADOR: 'Perfil removido em',
  AVALIACAO: 'Avaliação removida em',
}

function ehConteudoModeravel(alvo: AlvoModeracao): alvo is ConteudoModeravel {
  return alvo === 'PRESTADOR' || alvo === 'AVALIACAO'
}

function acoesDoRegistro({ alvo, alvoId, acao, createdAt }: Moderacao) {
  const linkPerfil = alvo === 'PRESTADOR'
  const restauravel = ehConteudoModeravel(alvo) && acao === 'REMOVER'

  if (!linkPerfil && !restauravel) {
    return null
  }

  return (
    <>
      {linkPerfil && (
        <LinkPerfil to={`/prestadores/${alvoId}`}>
          Ver perfil
          <Icon name="chevronDireita" size="sm" />
        </LinkPerfil>
      )}
      {restauravel && (
        <BotaoModeracao
          conteudo={alvo}
          id={alvoId}
          acao="RESTAURAR"
          descricaoAlvo={`${DESCRICAO_REMOVIDO[alvo]} ${formatarDataHora(createdAt)}`}
        />
      )}
    </>
  )
}

export function HistoricoModeracao() {
  const { aba, pagina, mudarAba, mudarPagina } = useAbaPaginada(ABAS)
  const moderacoes = useModeracoes(aba.alvo, pagina)

  const conteudo = () => {
    if (moderacoes.isPending) {
      return <IndicadorCarregando rotulo="Carregando histórico" />
    }

    if (moderacoes.isError) {
      return <EstadoErro erro={moderacoes.error} aoTentarNovamente={() => moderacoes.refetch()} />
    }

    if (moderacoes.data.content.length === 0) {
      return (
        <EstadoVazio
          icone="historico"
          titulo="Nenhuma ação registrada"
          descricao="Suspensões, remoções e restaurações feitas pela administração aparecem aqui."
        />
      )
    }

    return (
      <>
        <Lista>
          {moderacoes.data.content.map((moderacao) => (
            <li key={moderacao.id}>
              <CardGestao
                midia={
                  <MarcadorIcone>
                    <Icon name={ICONE_ALVO[moderacao.alvo]} />
                  </MarcadorIcone>
                }
                titulo={`${ROTULO_ACAO_MODERACAO[moderacao.acao]} · ${ROTULO_ALVO_MODERACAO[moderacao.alvo]}`}
                subtitulo={`Por ${moderacao.administradorNome} em ${formatarDataHora(moderacao.createdAt)}`}
                acoes={acoesDoRegistro(moderacao)}
              >
                {moderacao.motivo ? (
                  <Motivo variant="body2">{moderacao.motivo}</Motivo>
                ) : (
                  <SemMotivo variant="body2">Sem motivo informado</SemMotivo>
                )}
              </CardGestao>
            </li>
          ))}
        </Lista>
        <Paginacao
          pagina={moderacoes.data.page.number}
          totalPaginas={moderacoes.data.page.totalPages}
          aoMudar={mudarPagina}
        />
      </>
    )
  }

  return (
    <PainelAbas
      abas={ABAS}
      valor={aba.valor}
      rotulo="Tipo de conteúdo moderado"
      buscando={moderacoes.isFetching}
      esmaecido={moderacoes.isPlaceholderData}
      aoMudar={mudarAba}
    >
      {conteudo()}
    </PainelAbas>
  )
}
