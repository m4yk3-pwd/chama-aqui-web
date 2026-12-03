import { Button } from '@mui/material'
import { AvatarIniciais } from '../../../../shared/components/AvatarIniciais/AvatarIniciais'
import { formatarData } from '../../../../shared/utils/formatacao'
import { Icon } from '../../../../theme'
import type { Solicitacao } from '../../types'
import { ChipStatusSolicitacao } from '../ChipStatusSolicitacao/ChipStatusSolicitacao'
import {
  Card,
  Descricao,
  Identificacao,
  LinkPrestador,
  Observacao,
  Rodape,
  SeloAvaliado,
  Subtitulo,
  Titulo,
  Topo,
} from './CardSolicitacaoStyles'

interface CardSolicitacaoProps {
  solicitacao: Solicitacao
  avaliada: boolean
  aoCancelar: () => void
  aoAvaliar: () => void
}

function descreverDesfecho(solicitacao: Solicitacao) {
  if (solicitacao.status === 'CONCLUIDA' && solicitacao.concluidaEm) {
    return `Concluída em ${formatarData(solicitacao.concluidaEm)}`
  }
  if (solicitacao.status === 'CANCELADA' && solicitacao.canceladaEm) {
    const motivo = solicitacao.motivoCancelamento ? `: ${solicitacao.motivoCancelamento}` : ''
    return `Cancelada em ${formatarData(solicitacao.canceladaEm)}${motivo}`
  }
  return null
}

export function CardSolicitacao({ solicitacao, avaliada, aoCancelar, aoAvaliar }: CardSolicitacaoProps) {
  const titulo = solicitacao.servicoTitulo ?? solicitacao.categoriaNome ?? 'Serviço a combinar'
  const desfecho = descreverDesfecho(solicitacao)

  return (
    <Card>
      <Topo>
        <AvatarIniciais nome={solicitacao.prestadorNome} fotoUrl={null} />
        <Identificacao>
          <Titulo variant="h5" component="h3">
            {titulo}
          </Titulo>
          <Subtitulo variant="body2">
            <LinkPrestador to={`/prestadores/${solicitacao.prestadorId}`}>{solicitacao.prestadorNome}</LinkPrestador>
            {' · '}solicitado em {formatarData(solicitacao.solicitadaEm)}
          </Subtitulo>
        </Identificacao>
        <ChipStatusSolicitacao status={solicitacao.status} />
      </Topo>

      <Descricao variant="body2">{solicitacao.descricao}</Descricao>
      {desfecho && <Observacao variant="caption">{desfecho}</Observacao>}

      {solicitacao.status === 'SOLICITADA' && (
        <Rodape>
          <Button variant="outlined" color="error" size="small" onClick={aoCancelar}>
            Cancelar solicitação
          </Button>
        </Rodape>
      )}

      {solicitacao.status === 'CONCLUIDA' && (
        <Rodape>
          {avaliada ? (
            <SeloAvaliado variant="body2">
              <Icon name="checkCirculo" size="sm" />
              Você já avaliou este serviço
            </SeloAvaliado>
          ) : (
            <Button size="small" onClick={aoAvaliar} startIcon={<Icon name="avaliacao" size="sm" />}>
              Avaliar serviço
            </Button>
          )}
        </Rodape>
      )}
    </Card>
  )
}
