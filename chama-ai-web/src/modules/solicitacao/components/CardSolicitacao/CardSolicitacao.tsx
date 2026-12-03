import type { ReactNode } from 'react'
import { AvatarIniciais } from '../../../../shared/components/AvatarIniciais/AvatarIniciais'
import { formatarData, formatarTelefone } from '../../../../shared/utils/formatacao'
import { Icon } from '../../../../theme'
import type { Solicitacao } from '../../types'
import { ChipStatusSolicitacao } from '../ChipStatusSolicitacao/ChipStatusSolicitacao'
import {
  Card,
  ContatoCliente,
  Descricao,
  Identificacao,
  LinkContato,
  LinkPrestador,
  Observacao,
  Rodape,
  Subtitulo,
  Titulo,
  Topo,
} from './CardSolicitacaoStyles'

type Perspectiva = 'cliente' | 'prestador'

interface CardSolicitacaoProps {
  solicitacao: Solicitacao
  perspectiva: Perspectiva
  acoes?: ReactNode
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

export function CardSolicitacao({ solicitacao, perspectiva, acoes }: CardSolicitacaoProps) {
  const titulo = solicitacao.servicoTitulo ?? solicitacao.categoriaNome ?? 'Serviço a combinar'
  const desfecho = descreverDesfecho(solicitacao)
  const visaoDoCliente = perspectiva === 'cliente'
  const nomeDaOutraParte = visaoDoCliente ? solicitacao.prestadorNome : solicitacao.clienteNome

  return (
    <Card>
      <Topo>
        <AvatarIniciais nome={nomeDaOutraParte} fotoUrl={null} />
        <Identificacao>
          <Titulo variant="h5" component="h3">
            {titulo}
          </Titulo>
          <Subtitulo variant="body2">
            {visaoDoCliente ? (
              <LinkPrestador to={`/prestadores/${solicitacao.prestadorId}`}>{solicitacao.prestadorNome}</LinkPrestador>
            ) : (
              solicitacao.clienteNome
            )}
            {' · '}solicitado em {formatarData(solicitacao.solicitadaEm)}
          </Subtitulo>
        </Identificacao>
        <ChipStatusSolicitacao status={solicitacao.status} />
      </Topo>

      <Descricao variant="body2">{solicitacao.descricao}</Descricao>

      {!visaoDoCliente && (
        <ContatoCliente aria-label={`Contato de ${solicitacao.clienteNome}`}>
          {solicitacao.clienteTelefone && (
            <li>
              <LinkContato href={`tel:${solicitacao.clienteTelefone}`}>
                <Icon name="telefone" size="sm" />
                {formatarTelefone(solicitacao.clienteTelefone)}
              </LinkContato>
            </li>
          )}
          <li>
            <LinkContato href={`mailto:${solicitacao.clienteEmail}`}>
              <Icon name="email" size="sm" />
              {solicitacao.clienteEmail}
            </LinkContato>
          </li>
        </ContatoCliente>
      )}

      {desfecho && <Observacao variant="caption">{desfecho}</Observacao>}

      {acoes && <Rodape>{acoes}</Rodape>}
    </Card>
  )
}
