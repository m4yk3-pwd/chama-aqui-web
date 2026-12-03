import { useState } from 'react'
import { Button } from '@mui/material'
import { interpretarErroApi } from '../../../../shared/api/erroApi'
import { DialogoConfirmacao } from '../../../../shared/components/DialogoConfirmacao/DialogoConfirmacao'
import { EstadoErro } from '../../../../shared/components/EstadoErro/EstadoErro'
import { EstadoVazio } from '../../../../shared/components/EstadoVazio/EstadoVazio'
import { IndicadorCarregando } from '../../../../shared/components/IndicadorCarregando/IndicadorCarregando'
import { Paginacao } from '../../../../shared/components/Paginacao/Paginacao'
import { useNotificacao } from '../../../../shared/hooks/useNotificacao'
import { Icon } from '../../../../theme'
import { AbasSolicitacoes } from '../../components/AbasSolicitacoes/AbasSolicitacoes'
import { CardSolicitacao } from '../../components/CardSolicitacao/CardSolicitacao'
import { useAbaPaginada } from '../../hooks/useAbaPaginada'
import { useConcluirSolicitacao } from '../../hooks/useConcluirSolicitacao'
import { useSolicitacoesRecebidas } from '../../hooks/useSolicitacoesRecebidas'
import type { Solicitacao, StatusSolicitacao } from '../../types'
import { Lista, Pagina, Titulo } from './SolicitacoesRecebidasStyles'

const ABAS = [
  {
    valor: 'pendentes',
    status: 'SOLICITADA',
    rotulo: 'Pendentes',
    vazio: {
      titulo: 'Nenhuma solicitação pendente',
      descricao: 'Quando um cliente pedir um serviço pelo seu perfil, o pedido aparece aqui.',
    },
  },
  {
    valor: 'concluidas',
    status: 'CONCLUIDA',
    rotulo: 'Concluídas',
    vazio: { titulo: 'Nenhuma solicitação concluída', descricao: undefined },
  },
  {
    valor: 'canceladas',
    status: 'CANCELADA',
    rotulo: 'Canceladas',
    vazio: { titulo: 'Nenhuma solicitação cancelada', descricao: undefined },
  },
] as const satisfies readonly {
  valor: string
  status: StatusSolicitacao
  rotulo: string
  vazio: { titulo: string; descricao: string | undefined }
}[]

const STATUS_NAO_ENCONTRADO = 404

interface ConclusaoAtiva {
  solicitacao: Solicitacao
  aberto: boolean
}

export function SolicitacoesRecebidas() {
  const { notificar } = useNotificacao()
  const [conclusao, setConclusao] = useState<ConclusaoAtiva | null>(null)
  const concluir = useConcluirSolicitacao()
  const { aba, pagina, mudarAba, mudarPagina } = useAbaPaginada(ABAS)
  const solicitacoes = useSolicitacoesRecebidas(aba.status, pagina)

  const fecharConclusao = () => setConclusao((atual) => atual && { ...atual, aberto: false })

  const confirmarConclusao = () => {
    if (!conclusao) {
      return
    }
    concluir.mutate(conclusao.solicitacao.id, {
      onSuccess: () => {
        fecharConclusao()
        notificar({ mensagem: 'Serviço marcado como concluído. O cliente já pode avaliar.' })
      },
      onError: (erro) => notificar({ mensagem: interpretarErroApi(erro).mensagem, tipo: 'erro' }),
    })
  }

  const conteudo = () => {
    if (solicitacoes.isPending) {
      return <IndicadorCarregando rotulo="Carregando solicitações" />
    }

    if (solicitacoes.isError) {
      if (interpretarErroApi(solicitacoes.error).status === STATUS_NAO_ENCONTRADO) {
        return (
          <EstadoVazio
            icone="perfil"
            titulo="Seu perfil profissional ainda não existe"
            descricao="Crie o perfil com categoria, região e contato para aparecer na busca e receber solicitações."
          />
        )
      }
      return <EstadoErro erro={solicitacoes.error} aoTentarNovamente={() => solicitacoes.refetch()} />
    }

    if (solicitacoes.data.content.length === 0) {
      return <EstadoVazio icone="pedidos" titulo={aba.vazio.titulo} descricao={aba.vazio.descricao} />
    }

    return (
      <>
        <Lista>
          {solicitacoes.data.content.map((solicitacao) => (
            <li key={solicitacao.id}>
              <CardSolicitacao
                solicitacao={solicitacao}
                perspectiva="prestador"
                acoes={
                  solicitacao.status === 'SOLICITADA' && (
                    <Button
                      size="small"
                      color="success"
                      onClick={() => setConclusao({ solicitacao, aberto: true })}
                      startIcon={<Icon name="check" size="sm" />}
                    >
                      Marcar como concluída
                    </Button>
                  )
                }
              />
            </li>
          ))}
        </Lista>
        <Paginacao
          pagina={solicitacoes.data.page.number}
          totalPaginas={solicitacoes.data.page.totalPages}
          aoMudar={mudarPagina}
        />
      </>
    )
  }

  return (
    <Pagina>
      <Titulo variant="h2" component="h1">
        Solicitações recebidas
      </Titulo>

      <AbasSolicitacoes
        abas={ABAS}
        valor={aba.valor}
        rotulo="Situação das solicitações"
        buscando={solicitacoes.isFetching}
        esmaecido={solicitacoes.isPlaceholderData}
        aoMudar={mudarAba}
      >
        {conteudo()}
      </AbasSolicitacoes>

      {conclusao && (
        <DialogoConfirmacao
          key={conclusao.solicitacao.id}
          aberto={conclusao.aberto}
          titulo="Marcar como concluída?"
          subtitulo={conclusao.solicitacao.clienteNome}
          descricao="Confirme só depois de terminar o serviço. Depois disso o cliente poderá avaliar o atendimento, e a solicitação não pode voltar a ficar pendente."
          rotuloConfirmar="Marcar como concluída"
          confirmando={concluir.isPending}
          aoConfirmar={confirmarConclusao}
          aoFechar={fecharConclusao}
        />
      )}
    </Pagina>
  )
}
