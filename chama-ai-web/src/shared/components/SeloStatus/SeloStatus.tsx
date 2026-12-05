import { Icon, type IconName } from '../../../theme'
import { Selo, type TomStatus } from './SeloStatusStyles'

export type { TomStatus }

interface SeloStatusProps {
  tom: TomStatus
  icone: IconName
  rotulo: string
}

export function SeloStatus({ tom, icone, rotulo }: SeloStatusProps) {
  return <Selo tom={tom} size="small" icon={<Icon name={icone} size="sm" />} label={rotulo} />
}
