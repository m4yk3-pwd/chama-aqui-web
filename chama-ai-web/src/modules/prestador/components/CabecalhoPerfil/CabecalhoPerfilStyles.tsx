import { Typography } from '@mui/material'
import { styled } from '@mui/material/styles'

export const Cabecalho = styled('header')(({ theme }) => ({
  overflow: 'hidden',
  backgroundColor: theme.palette.background.paper,
  border: `1px solid ${theme.palette.divider}`,
  borderRadius: theme.radius.xl,
}))

export const Capa = styled('div')(({ theme }) => ({
  height: theme.sizes.capaPerfilHeight,
  backgroundImage: `linear-gradient(120deg, ${theme.palette.secondary.dark} 0%, ${theme.palette.secondary.main} 50%, ${theme.palette.primary.main} 100%)`,
}))

export const Conteudo = styled('div')(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  gap: theme.spacing(theme.space.sm),
  padding: theme.spacing(0, theme.space.md, theme.space.md),
  [theme.breakpoints.up('sm')]: {
    padding: theme.spacing(0, theme.space.lg, theme.space.lg),
  },
}))

export const MolduraFoto = styled('div')(({ theme }) => ({
  alignSelf: 'flex-start',
  marginTop: -theme.sizes.avatar.xl / 2,
  border: `4px solid ${theme.palette.background.paper}`,
  borderRadius: theme.radius.pill,
}))

export const Nome = styled(Typography)(({ theme }) => ({
  color: theme.palette.secondary.main,
  overflowWrap: 'anywhere',
})) as typeof Typography

export const Categorias = styled('ul')(({ theme }) => ({
  listStyle: 'none',
  margin: 0,
  padding: 0,
  display: 'flex',
  flexWrap: 'wrap',
  gap: theme.spacing(theme.space.xs),
}))

export const Resumo = styled('ul')(({ theme }) => ({
  listStyle: 'none',
  margin: 0,
  padding: 0,
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  gap: theme.spacing(theme.space.xs, theme.space.md),
}))

export const ItemResumo = styled('li')(({ theme }) => ({
  ...theme.typography.body2,
  display: 'inline-flex',
  alignItems: 'center',
  gap: theme.spacing(theme.space.xxs),
  color: theme.palette.text.secondary,
}))

export const AreaAcao = styled('div')(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  marginTop: theme.spacing(theme.space.xs),
  [theme.breakpoints.up('sm')]: {
    flexDirection: 'row',
  },
}))
