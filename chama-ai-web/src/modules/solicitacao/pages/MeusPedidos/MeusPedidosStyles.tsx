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

export const Titulo = styled(Typography)(({ theme }) => ({
  color: theme.palette.secondary.main,
})) as typeof Typography

export const AreaAbas = styled('div')(({ theme }) => ({
  borderBottom: `1px solid ${theme.palette.divider}`,
}))

export const PainelAba = styled('section', {
  shouldForwardProp: (propriedade) => propriedade !== 'carregando',
})<{ carregando: boolean }>(({ theme, carregando }) => ({
  display: 'flex',
  flexDirection: 'column',
  gap: theme.spacing(theme.space.md),
  opacity: carregando ? theme.palette.action.disabledOpacity : 1,
  transition: theme.transitions.create('opacity'),
}))

export const Lista = styled('ul')(({ theme }) => ({
  listStyle: 'none',
  margin: 0,
  padding: 0,
  display: 'flex',
  flexDirection: 'column',
  gap: theme.spacing(theme.space.sm),
}))
