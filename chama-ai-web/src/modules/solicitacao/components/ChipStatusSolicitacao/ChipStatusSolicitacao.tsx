import { SeloStatus, type TomStatus } from '../../../../shared/components/SeloStatus/SeloStatus'
import type { IconName } from '../../../../theme'
import { ROTULO_STATUS_SOLICITACAO, type StatusSolicitacao } from '../../types'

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

  return <SeloStatus tom={tom} icone={icone} rotulo={ROTULO_STATUS_SOLICITACAO[status]} />
}
