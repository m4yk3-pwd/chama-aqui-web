import { Typography } from '@mui/material'
import { styled } from '@mui/material/styles'
import { Link } from 'react-router'

export const Card = styled('article')(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  gap: theme.spacing(theme.space.sm),
  padding: theme.spacing(theme.space.md),
  backgroundColor: theme.palette.background.paper,
  border: `1px solid ${theme.palette.divider}`,
  borderRadius: theme.radius.xl,
  boxShadow: theme.elevation.sm,
}))

export const Topo = styled('div')(({ theme }) => ({
  display: 'flex',
  alignItems: 'flex-start',
  gap: theme.spacing(theme.space.sm),
  minWidth: 0,
}))

export const Identificacao = styled('div')(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  gap: theme.spacing(theme.space.xxs),
  flex: 1,
  minWidth: 0,
}))

export const Titulo = styled(Typography)(({ theme }) => ({
  color: theme.palette.text.primary,
  overflowWrap: 'anywhere',
})) as typeof Typography

export const Subtitulo = styled(Typography)(({ theme }) => ({
  color: theme.palette.text.secondary,
  overflowWrap: 'anywhere',
}))

export const LinkPrestador = styled(Link)(({ theme }) => ({
  color: theme.palette.secondary.main,
  fontWeight: theme.fontWeights.semibold,
  textDecoration: 'none',
  '&:hover, &:focus-visible': {
    textDecoration: 'underline',
  },
}))

export const Descricao = styled(Typography)(({ theme }) => ({
  color: theme.palette.text.primary,
  whiteSpace: 'pre-line',
  overflowWrap: 'anywhere',
  display: '-webkit-box',
  WebkitLineClamp: 3,
  WebkitBoxOrient: 'vertical',
  overflow: 'hidden',
}))

export const Observacao = styled(Typography)(({ theme }) => ({
  color: theme.palette.text.secondary,
  overflowWrap: 'anywhere',
}))

export const Rodape = styled('div')(({ theme }) => ({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  justifyContent: 'flex-end',
  gap: theme.spacing(theme.space.xs),
  paddingTop: theme.spacing(theme.space.sm),
  borderTop: `1px solid ${theme.palette.divider}`,
}))

export const ContatoCliente = styled('ul')(({ theme }) => ({
  listStyle: 'none',
  margin: 0,
  padding: 0,
  display: 'flex',
  flexWrap: 'wrap',
  gap: theme.spacing(theme.space.xs, theme.space.md),
}))

export const LinkContato = styled('a')(({ theme }) => ({
  ...theme.typography.body2,
  display: 'inline-flex',
  alignItems: 'center',
  gap: theme.spacing(theme.space.xxs),
  color: theme.palette.secondary.main,
  fontWeight: theme.fontWeights.medium,
  textDecoration: 'none',
  overflowWrap: 'anywhere',
  '&:hover, &:focus-visible': {
    textDecoration: 'underline',
  },
}))
