import { Typography } from '@mui/material'
import { styled } from '@mui/material/styles'

export const Container = styled('div')(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  gap: theme.spacing(theme.space.sm),
  width: '100%',
}))

export const Busca = styled('div')(({ theme }) => ({
  display: 'grid',
  gridTemplateColumns: `${theme.sizes.campoUfWidth}px 1fr`,
  gap: theme.spacing(theme.space.xs),
  alignItems: 'start',
}))

export const Erro = styled(Typography)(({ theme }) => ({
  color: theme.palette.error.main,
}))

export const ListaCidades = styled('ul')(({ theme }) => ({
  listStyle: 'none',
  margin: 0,
  padding: 0,
  display: 'flex',
  flexWrap: 'wrap',
  gap: theme.spacing(theme.space.xs),
}))
