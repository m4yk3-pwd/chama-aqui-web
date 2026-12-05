import { Typography } from '@mui/material'
import { styled } from '@mui/material/styles'

export const Pagina = styled('div')(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  gap: theme.spacing(theme.space.md),
  width: '100%',
  maxWidth: theme.sizes.perfilWidth,
  margin: '0 auto',
  padding: theme.spacing(theme.space.lg, theme.space.md),
  [theme.breakpoints.up('md')]: {
    padding: theme.spacing(theme.space.lg),
  },
}))

export const Cabecalho = styled('div')(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  gap: theme.spacing(theme.space.xxs),
}))

export const Sobretitulo = styled(Typography)(({ theme }) => ({
  display: 'inline-flex',
  alignItems: 'center',
  gap: theme.spacing(theme.space.xxs),
  color: theme.palette.primary.main,
  fontWeight: theme.fontWeights.semibold,
}))

export const Titulo = styled(Typography)(({ theme }) => ({
  color: theme.palette.secondary.main,
})) as typeof Typography

export const AreaNavegacao = styled('nav')(({ theme }) => ({
  borderBottom: `1px solid ${theme.palette.divider}`,
}))
