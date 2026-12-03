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
  flexWrap: 'wrap',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: theme.spacing(theme.space.sm),
}))

export const Titulo = styled(Typography)(({ theme }) => ({
  color: theme.palette.secondary.main,
})) as typeof Typography

export const SemPortfolio = styled(Typography)(({ theme }) => ({
  color: theme.palette.text.secondary,
}))
