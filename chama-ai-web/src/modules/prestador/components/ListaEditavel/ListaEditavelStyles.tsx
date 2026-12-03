import { Typography } from '@mui/material'
import { styled } from '@mui/material/styles'

export const Container = styled('div')(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  gap: theme.spacing(theme.space.sm),
}))

export const Itens = styled('ul')(({ theme }) => ({
  listStyle: 'none',
  margin: 0,
  padding: 0,
  display: 'flex',
  flexDirection: 'column',
  gap: theme.spacing(theme.space.sm),
}))

export const Vazio = styled(Typography)(({ theme }) => ({
  padding: theme.spacing(theme.space.md),
  borderRadius: theme.radius.lg,
  backgroundColor: theme.palette.background.subtle,
  color: theme.palette.text.secondary,
}))

export const Erro = styled(Typography)(({ theme }) => ({
  color: theme.palette.error.main,
}))

export const Rodape = styled('div')(({ theme }) => ({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  gap: theme.spacing(theme.space.sm),
}))

export const Dica = styled(Typography)(({ theme }) => ({
  color: theme.palette.text.secondary,
}))
