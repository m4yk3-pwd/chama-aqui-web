import { useState } from 'react'
import { Button, Tab, Tabs } from '@mui/material'
import { Link, useSearchParams } from 'react-router'
import { interpretarErroApi } from '../../../../shared/api/erroApi'
import { EstadoErro } from '../../../../shared/components/EstadoErro/EstadoErro'
import { EstadoVazio } from '../../../../shared/components/EstadoVazio/EstadoVazio'
import { IndicadorCarregando } from '../../../../shared/components/IndicadorCarregando/IndicadorCarregando'
import { Paginacao } from '../../../../shared/components/Paginacao/Paginacao'
import { useNotificacao } from '../../../../shared/hooks/useNotificacao'
import { formatarData } from '../../../../shared/utils/formatacao'
import { DialogoAvaliacao, useCriarAvaliacao, type AvaliacaoFormulario } from '../../../avaliacao'
import { CardSolicitacao } from '../../components/CardSolicitacao/CardSolicitacao'
import { DialogoCancelamento } from '../../components/DialogoCancelamento/DialogoCancelamento'
import { useCancelarSolicitacao } from '../../hooks/useCancelarSolicitacao'
import { useSolicitacoesEnviadas } from '../../hooks/useSolicitacoesEnviadas'
import type { CancelamentoFormulario } from '../../schemas/cancelamentoSchema'
import type { Solicitacao, StatusSolicitacao } from '../../types'
import { AreaAbas, Lista, Pagina, PainelAba, Titulo } from './MeusPedidosStyles'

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

type ValorAba = (typeof ABAS)[number]['valor']

const STATUS_CONFLITO = 409

interface DialogoAtivo {
  solicitacao: Solicitacao
  aberto: boolean
}

function fecharDialogo(atual: DialogoAtivo | null) {
  return atual && { ...atual, aberto: false }
}

export function MeusPedidos() {
  const [parametros, setParametros] = useSearchParams()
  const { notificar } = useNotificacao()
  const [cancelamento, setCancelamento] = useState<DialogoAtivo | null>(null)
  const [avaliacao, setAvaliacao] = useState<DialogoAtivo | null>(null)
  const [avaliadas, setAvaliadas] = useState<ReadonlySet<string>>(new Set())
  const cancelar = useCancelarSolicitacao()
  const criarAvaliacao = useCriarAvaliacao()

  const aba = ABAS.find((opcao) => opcao.valor === parametros.get('aba')) ?? ABAS[0]
  const pagina = Math.max(0, Math.floor(Number(parametros.get('pagina')) || 1) - 1)
  const solicitacoes = useSolicitacoesEnviadas(aba.status, pagina)

  const mudarAba = (valor: ValorAba) => setParametros(valor === ABAS[0].valor ? {} : { aba: valor })

  const mudarPagina = (novaPagina: number) => {
    const novosParametros = new URLSearchParams(parametros)
    if (novaPagina > 0) {
      novosParametros.set('pagina', String(novaPagina + 1))
    } else {
      novosParametros.delete('pagina')
    }
    setParametros(novosParametros)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const marcarComoAvaliada = (id: string) => setAvaliadas((atuais) => new Set(atuais).add(id))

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
    const { id } = avaliacao.solicitacao
    try {
      await criarAvaliacao.mutateAsync({ solicitacaoId: id, nota, comentario: comentario || null })
      notificar({ mensagem: 'Avaliação enviada. Obrigado por contar como foi!' })
    } catch (erro) {
      const erroApi = interpretarErroApi(erro)
      if (erroApi.status !== STATUS_CONFLITO) {
        throw erro
      }
      notificar({ mensagem: erroApi.mensagem, tipo: 'informacao' })
    }
    marcarComoAvaliada(id)
    setAvaliacao(fecharDialogo)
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
                avaliada={avaliadas.has(solicitacao.id)}
                aoCancelar={() => setCancelamento({ solicitacao, aberto: true })}
                aoAvaliar={() => setAvaliacao({ solicitacao, aberto: true })}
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

      <AreaAbas>
        <Tabs
          value={aba.valor}
          onChange={(_, valor: ValorAba) => mudarAba(valor)}
          variant="scrollable"
          allowScrollButtonsMobile
          aria-label="Situação dos pedidos"
        >
          {ABAS.map((opcao) => (
            <Tab
              key={opcao.valor}
              value={opcao.valor}
              label={opcao.rotulo}
              id={`aba-${opcao.valor}`}
              aria-controls={`painel-${opcao.valor}`}
            />
          ))}
        </Tabs>
      </AreaAbas>

      <PainelAba
        role="tabpanel"
        id={`painel-${aba.valor}`}
        aria-labelledby={`aba-${aba.valor}`}
        aria-busy={solicitacoes.isFetching}
        carregando={solicitacoes.isPlaceholderData}
      >
        {conteudo()}
      </PainelAba>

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
