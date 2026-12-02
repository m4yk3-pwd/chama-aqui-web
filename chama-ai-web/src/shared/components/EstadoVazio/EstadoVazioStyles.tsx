import { Typography } from '@mui/material'
import { styled } from '@mui/material/styles'

export const Container = styled('div')(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  textAlign: 'center',
  gap: theme.spacing(theme.space.sm),
  padding: theme.spacing(theme.space.xl, theme.space.md),
}))

export const FundoIcone = styled('span')(({ theme }) => ({
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: theme.sizes.avatar.lg,
  height: theme.sizes.avatar.lg,
  borderRadius: theme.radius.pill,
  backgroundColor: theme.palette.background.subtle,
  color: theme.palette.primary.main,
}))

export const Titulo = styled(Typography)(({ theme }) => ({
  color: theme.palette.text.primary,
})) as typeof Typography

export const Descricao = styled(Typography)(({ theme }) => ({
  maxWidth: theme.sizes.formularioWidth,
  color: theme.palette.text.secondary,
}))
