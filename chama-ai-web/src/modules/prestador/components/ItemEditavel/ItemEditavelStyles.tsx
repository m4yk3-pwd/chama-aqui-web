import { Typography } from '@mui/material'
import { styled } from '@mui/material/styles'

export const Item = styled('li')(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  gap: theme.spacing(theme.space.sm),
  padding: theme.spacing(theme.space.sm, theme.space.md, theme.space.md),
  border: `1px solid ${theme.palette.divider}`,
  borderRadius: theme.radius.lg,
}))

export const Cabecalho = styled('div')(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: theme.spacing(theme.space.xs),
}))

export const Titulo = styled(Typography)(({ theme }) => ({
  color: theme.palette.text.secondary,
})) as typeof Typography

export const Conteudo = styled('div')(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  gap: theme.spacing(theme.space.md),
}))
