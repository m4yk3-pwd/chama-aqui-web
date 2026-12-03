import { Typography } from '@mui/material'
import { styled } from '@mui/material/styles'

export const Container = styled('section', {
  shouldForwardProp: (propriedade) => propriedade !== 'perigo',
})<{ perigo: boolean }>(({ theme, perigo }) => ({
  display: 'flex',
  flexDirection: 'column',
  gap: theme.spacing(theme.space.md),
  padding: theme.spacing(theme.space.md),
  backgroundColor: theme.palette.background.paper,
  border: `1px solid ${perigo ? theme.palette.error.main : theme.palette.divider}`,
  borderRadius: theme.radius.xl,
  boxShadow: theme.elevation.sm,
  '& h2': {
    color: perigo ? theme.palette.error.main : theme.palette.secondary.main,
  },
  [theme.breakpoints.up('sm')]: {
    padding: theme.spacing(theme.space.lg),
  },
}))

export const Cabecalho = styled('div')(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  gap: theme.spacing(theme.space.xxs),
}))

export const Titulo = styled(Typography)({}) as typeof Typography

export const Descricao = styled(Typography)(({ theme }) => ({
  color: theme.palette.text.secondary,
}))
