import { Typography } from '@mui/material'
import { styled } from '@mui/material/styles'

export const Container = styled('div')(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  gap: theme.spacing(theme.space.sm),
}))

export const Identificacao = styled('div')(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  gap: theme.spacing(theme.space.md),
  minWidth: 0,
}))

export const Informacoes = styled('div')(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  gap: theme.spacing(theme.space.xxs),
  minWidth: 0,
}))

export const Nome = styled(Typography)({
  overflowWrap: 'anywhere',
}) as typeof Typography

export const Dica = styled(Typography)(({ theme }) => ({
  color: theme.palette.text.secondary,
}))

export const Acoes = styled('div')(({ theme }) => ({
  display: 'flex',
  flexWrap: 'wrap',
  gap: theme.spacing(theme.space.xs),
}))
