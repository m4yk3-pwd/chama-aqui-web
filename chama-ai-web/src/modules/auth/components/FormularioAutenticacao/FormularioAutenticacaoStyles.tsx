import { Typography } from '@mui/material'
import { styled } from '@mui/material/styles'
import { Link } from 'react-router'

export const Formulario = styled('form')(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  gap: theme.spacing(theme.space.md),
}))

export const Cabecalho = styled('div')(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  gap: theme.spacing(theme.space.xxs),
  marginBottom: theme.spacing(theme.space.xs),
}))

export const Subtitulo = styled(Typography)(({ theme }) => ({
  color: theme.palette.text.secondary,
}))

export const Rodape = styled(Typography)(({ theme }) => ({
  textAlign: 'center',
  color: theme.palette.text.secondary,
}))

export const LinkRodape = styled(Link)(({ theme }) => ({
  color: theme.palette.primary.main,
  fontWeight: theme.fontWeights.semibold,
  textDecoration: 'none',
  '&:hover, &:focus-visible': {
    textDecoration: 'underline',
  },
}))
