import { styled } from '@mui/material/styles'
import { Icon } from '../../../../theme'

export const Container = styled('span')(({ theme }) => ({
  display: 'inline-flex',
  gap: theme.spacing(theme.space.xxs / 2),
}))

export const Estrela = styled(Icon, {
  shouldForwardProp: (propriedade) => propriedade !== 'preenchida',
})<{ preenchida: boolean }>(({ theme, preenchida }) => ({
  color: preenchida ? theme.palette.accent.dark : theme.palette.text.disabled,
  fill: preenchida ? theme.palette.accent.main : 'none',
}))
