import { Typography } from '@mui/material'
import { styled } from '@mui/material/styles'
import { Icon } from '../../../theme'

export const Container = styled('span')(({ theme }) => ({
  display: 'inline-flex',
  alignItems: 'center',
  gap: theme.spacing(theme.space.xxs),
}))

export const Estrela = styled(Icon)(({ theme }) => ({
  color: theme.palette.accent.dark,
  fill: theme.palette.accent.main,
}))

export const Nota = styled(Typography)(({ theme }) => ({
  fontWeight: theme.fontWeights.semibold,
  color: theme.palette.text.primary,
}))

export const Total = styled(Typography)(({ theme }) => ({
  color: theme.palette.text.secondary,
}))
