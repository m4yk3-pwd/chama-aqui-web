import { useState } from 'react'
import { Button } from '@mui/material'
import { Link } from 'react-router'
import { interpretarErroApi } from '../../../../shared/api/erroApi'
import { EstadoErro } from '../../../../shared/components/EstadoErro/EstadoErro'
import { EstadoVazio } from '../../../../shared/components/EstadoVazio/EstadoVazio'
import { IndicadorCarregando } from '../../../../shared/components/IndicadorCarregando/IndicadorCarregando'
import { Paginacao } from '../../../../shared/components/Paginacao/Paginacao'
import { useNotificacao } from '../../../../shared/hooks/useNotificacao'
import { formatarData } from '../../../../shared/utils/formatacao'
import { DialogoAvaliacao, useCriarAvaliacao, type AvaliacaoFormulario } from '../../../avaliacao'
import { Icon } from '../../../../theme'
import { AbasSolicitacoes } from '../../components/AbasSolicitacoes/AbasSolicitacoes'
import { CardSolicitacao } from '../../components/CardSolicitacao/CardSolicitacao'
import { DialogoCancelamento } from '../../components/DialogoCancelamento/DialogoCancelamento'
import { useAbaPaginada } from '../../hooks/useAbaPaginada'
import { useCancelarSolicitacao } from '../../hooks/useCancelarSolicitacao'
import { useSolicitacoesEnviadas } from '../../hooks/useSolicitacoesEnviadas'
import type { CancelamentoFormulario } from '../../schemas/cancelamentoSchema'
import type { Solicitacao, StatusSolicitacao } from '../../types'
import { Lista, Pagina, SeloAvaliado, Titulo } from './MeusPedidosStyles'

const ABAS = [
  {
    valor: 'andamento',
    status: 'SOLICITADA',
    rotulo: 'Em andamento',
    vazio: {
      titulo: 'Nenhum pedido em andamento',
      descricao: 'Encontre um profissional e envie uma solicitação pelo perfil dele.',
    },
  },
  {
    valor: 'concluidos',
    status: 'CONCLUIDA',
    rotulo: 'Concluídos',
    vazio: {
      titulo: 'Nenhum serviço concluído ainda',
      descricao: 'Quando o profissional marcar o serviço como concluído, ele aparece aqui para você avaliar.',
    },
  },
  {
    valor: 'cancelados',
    status: 'CANCELADA',
    rotulo: 'Cancelados',
    vazio: { titulo: 'Nenhum pedido cancelado', descricao: undefined },
  },
] as const satisfies readonly {
  valor: string
  status: StatusSolicitacao
  rotulo: string
  vazio: { titulo: string; descricao: string | undefined }
}[]

const STATUS_CONFLITO = 409

interface DialogoAtivo {
  solicitacao: Solicitacao
  aberto: boolean
}

function fecharDialogo(atual: DialogoAtivo | null) {
  return atual && { ...atual, aberto: false }
}

export function MeusPedidos() {
  const { notificar } = useNotificacao()
  const [cancelamento, setCancelamento] = useState<DialogoAtivo | null>(null)
  const [avaliacao, setAvaliacao] = useState<DialogoAtivo | null>(null)
  const cancelar = useCancelarSolicitacao()
  const criarAvaliacao = useCriarAvaliacao()

  const { aba, pagina, mudarAba, mudarPagina } = useAbaPaginada(ABAS)
  const solicitacoes = useSolicitacoesEnviadas(aba.status, pagina)

  const confirmarCancelamento = async ({ motivo }: CancelamentoFormulario) => {
    if (!cancelamento) {
      return
    }
    await cancelar.mutateAsync({ id: cancelamento.solicitacao.id, motivo: motivo || null })
    setCancelamento(fecharDialogo)
    notificar({ mensagem: 'Solicitação cancelada.' })
  }

  const enviarAvaliacao = async ({ nota, comentario }: AvaliacaoFormulario) => {
    if (!avaliacao) {
      return
    }
    try {
      await criarAvaliacao.mutateAsync({
        solicitacaoId: avaliacao.solicitacao.id,
        nota,
        comentario: comentario || null,
      })
      notificar({ mensagem: 'Avaliação enviada. Obrigado por contar como foi!' })
    } catch (erro) {
      const erroApi = interpretarErroApi(erro)
      if (erroApi.status !== STATUS_CONFLITO) {
        throw erro
      }
      notificar({ mensagem: erroApi.mensagem, tipo: 'informacao' })
    }
    setAvaliacao(fecharDialogo)
  }

  const acoesDaSolicitacao = (solicitacao: Solicitacao) => {
    if (solicitacao.status === 'SOLICITADA') {
      return (
        <Button
          variant="outlined"
          color="error"
          size="small"
          onClick={() => setCancelamento({ solicitacao, aberto: true })}
        >
          Cancelar solicitação
        </Button>
      )
    }
    if (solicitacao.status === 'CONCLUIDA') {
      return solicitacao.avaliada ? (
        <SeloAvaliado variant="body2">
          <Icon name="checkCirculo" size="sm" />
          Você já avaliou este serviço
        </SeloAvaliado>
      ) : (
        <Button
          size="small"
          onClick={() => setAvaliacao({ solicitacao, aberto: true })}
          startIcon={<Icon name="avaliacao" size="sm" />}
        >
          Avaliar serviço
        </Button>
      )
    }
    return null
  }

  const conteudo = () => {
    if (solicitacoes.isPending) {
      return <IndicadorCarregando rotulo="Carregando seus pedidos" />
    }

    if (solicitacoes.isError) {
      return <EstadoErro erro={solicitacoes.error} aoTentarNovamente={() => solicitacoes.refetch()} />
    }

    if (solicitacoes.data.content.length === 0) {
      return (
        <EstadoVazio
          icone="pedidos"
          titulo={aba.vazio.titulo}
          descricao={aba.vazio.descricao}
          acao={
            aba.status === 'SOLICITADA' && (
              <Button component={Link} to="/buscar">
                Buscar profissionais
              </Button>
            )
          }
        />
      )
    }

    return (
      <>
        <Lista>
          {solicitacoes.data.content.map((solicitacao) => (
            <li key={solicitacao.id}>
              <CardSolicitacao
                solicitacao={solicitacao}
                perspectiva="cliente"
                acoes={acoesDaSolicitacao(solicitacao)}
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
        Meus pedidos
      </Titulo>

      <AbasSolicitacoes
        abas={ABAS}
        valor={aba.valor}
        rotulo="Situação dos pedidos"
        buscando={solicitacoes.isFetching}
        esmaecido={solicitacoes.isPlaceholderData}
        aoMudar={mudarAba}
      >
        {conteudo()}
      </AbasSolicitacoes>

      {cancelamento && (
        <DialogoCancelamento
          key={cancelamento.solicitacao.id}
          aberto={cancelamento.aberto}
          nomeProfissional={cancelamento.solicitacao.prestadorNome}
          cancelando={cancelar.isPending}
          aoConfirmar={confirmarCancelamento}
          aoFechar={() => setCancelamento(fecharDialogo)}
        />
      )}

      {avaliacao && (
        <DialogoAvaliacao
          key={avaliacao.solicitacao.id}
          aberto={avaliacao.aberto}
          titulo="Avaliar serviço"
          subtitulo={[
            avaliacao.solicitacao.prestadorNome,
            avaliacao.solicitacao.servicoTitulo,
            avaliacao.solicitacao.concluidaEm && `concluído em ${formatarData(avaliacao.solicitacao.concluidaEm)}`,
          ]
            .filter(Boolean)
            .join(' · ')}
          enviando={criarAvaliacao.isPending}
          aoEnviar={enviarAvaliacao}
          aoFechar={() => setAvaliacao(fecharDialogo)}
        />
      )}
    </Pagina>
  )
}
