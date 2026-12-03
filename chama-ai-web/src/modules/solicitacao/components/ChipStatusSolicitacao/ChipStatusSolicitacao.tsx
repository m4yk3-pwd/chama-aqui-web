import { Icon, type IconName } from '../../../../theme'
import { ROTULO_STATUS_SOLICITACAO, type StatusSolicitacao } from '../../types'
import { Selo, type TomStatus } from './ChipStatusSolicitacaoStyles'

const APARENCIA: Record<StatusSolicitacao, { tom: TomStatus; icone: IconName }> = {
  SOLICITADA: { tom: 'pendente', icone: 'horario' },
  CONCLUIDA: { tom: 'concluida', icone: 'check' },
  CANCELADA: { tom: 'cancelada', icone: 'fechar' },
}

interface ChipStatusSolicitacaoProps {
  status: StatusSolicitacao
}

export function ChipStatusSolicitacao({ status }: ChipStatusSolicitacaoProps) {
  const { tom, icone } = APARENCIA[status]

  return (
    <Selo
      tom={tom}
      size="small"
      icon={<Icon name={icone} size="sm" />}
      label={ROTULO_STATUS_SOLICITACAO[status]}
    />
  )
}
