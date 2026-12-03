import { Typography } from '@mui/material'
import { styled } from '@mui/material/styles'

export const Lista = styled('ul')(({ theme }) => ({
  listStyle: 'none',
  margin: 0,
  padding: 0,
  display: 'flex',
  flexDirection: 'column',
  gap: theme.spacing(theme.space.sm),
}))

export const Item = styled('li')(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  gap: theme.spacing(theme.space.xxs),
  padding: theme.spacing(theme.space.md),
  backgroundColor: theme.palette.background.paper,
  border: `1px solid ${theme.palette.divider}`,
  borderRadius: theme.radius.lg,
}))

export const TituloServico = styled(Typography)(({ theme }) => ({
  color: theme.palette.text.primary,
  overflowWrap: 'anywhere',
})) as typeof Typography

export const CategoriaServico = styled(Typography)(({ theme }) => ({
  color: theme.palette.text.secondary,
}))

export const DescricaoServico = styled(Typography)(({ theme }) => ({
  color: theme.palette.text.primary,
  whiteSpace: 'pre-line',
  overflowWrap: 'anywhere',
}))

export const RodapeServico = styled('div')(({ theme }) => ({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: theme.spacing(theme.space.xs, theme.space.md),
  marginTop: theme.spacing(theme.space.xs),
}))

export const Preco = styled(Typography)(({ theme }) => ({
  color: theme.palette.text.secondary,
}))

export const ValorPreco = styled('strong')(({ theme }) => ({
  color: theme.palette.primary.main,
  fontWeight: theme.fontWeights.semibold,
}))
