import { iniciaisDoNome } from '../../utils/formatacao'
import { Avatar, type TamanhoAvatar } from './AvatarIniciaisStyles'

interface AvatarIniciaisProps {
  nome: string
  fotoUrl: string | null
  tamanho?: TamanhoAvatar
}

export function AvatarIniciais({ nome, fotoUrl, tamanho = 'md' }: AvatarIniciaisProps) {
  return (
    <Avatar src={fotoUrl ?? undefined} alt={nome} tamanho={tamanho}>
      {iniciaisDoNome(nome)}
    </Avatar>
  )
}
