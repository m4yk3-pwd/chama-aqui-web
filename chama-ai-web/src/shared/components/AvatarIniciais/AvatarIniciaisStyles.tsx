import { Avatar as AvatarMui } from '@mui/material'
import { styled } from '@mui/material/styles'
import type { AppTheme } from '../../../theme'

export type TamanhoAvatar = keyof AppTheme['sizes']['avatar']

const VARIANTE_POR_TAMANHO = {
  sm: 'caption',
  md: 'subtitle1',
  lg: 'h3',
  xl: 'h1',
} as const satisfies Record<TamanhoAvatar, keyof AppTheme['typography']>

export const Avatar = styled(AvatarMui, {
  shouldForwardProp: (propriedade) => propriedade !== 'tamanho',
})<{ tamanho: TamanhoAvatar }>(({ theme, tamanho }) => ({
  width: theme.sizes.avatar[tamanho],
  height: theme.sizes.avatar[tamanho],
  fontSize: theme.typography[VARIANTE_POR_TAMANHO[tamanho]].fontSize,
}))
