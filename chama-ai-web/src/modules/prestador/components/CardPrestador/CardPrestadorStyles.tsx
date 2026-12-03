import { Button, Typography } from '@mui/material'
import { styled } from '@mui/material/styles'

export const Card = styled('article')(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  gap: theme.spacing(theme.space.sm),
  height: '100%',
  padding: theme.spacing(theme.space.md),
  backgroundColor: theme.palette.background.paper,
  border: `1px solid ${theme.palette.divider}`,
  borderRadius: theme.radius.xl,
  boxShadow: theme.elevation.sm,
}))

export const Topo = styled('div')(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  gap: theme.spacing(theme.space.sm),
  minWidth: 0,
}))

export const Identificacao = styled('div')({
  display: 'flex',
  flexDirection: 'column',
  minWidth: 0,
})

export const Nome = styled(Typography)(({ theme }) => ({
  color: theme.palette.text.primary,
  overflowWrap: 'anywhere',
})) as typeof Typography

export const AreaAcao = styled('div')({
  alignSelf: 'flex-start',
  flexShrink: 0,
  marginLeft: 'auto',
})

export const Categorias = styled(Typography)(({ theme }) => ({
  color: theme.palette.text.secondary,
}))

export const Detalhes = styled('div')(({ theme }) => ({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  columnGap: theme.spacing(theme.space.md),
  rowGap: theme.spacing(theme.space.xxs),
}))

export const Localizacao = styled(Typography)(({ theme }) => ({
  display: 'inline-flex',
  alignItems: 'center',
  gap: theme.spacing(theme.space.xxs),
  color: theme.palette.text.secondary,
}))

export const Rodape = styled('div')(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: theme.spacing(theme.space.sm),
  marginTop: 'auto',
  paddingTop: theme.spacing(theme.space.sm),
  borderTop: `1px solid ${theme.palette.divider}`,
}))

export const Preco = styled(Typography)(({ theme }) => ({
  color: theme.palette.text.secondary,
}))

export const ValorPreco = styled('strong')(({ theme }) => ({
  color: theme.palette.text.primary,
  fontWeight: theme.fontWeights.semibold,
}))

export const BotaoVerPerfil = styled(Button)({
  flexShrink: 0,
  whiteSpace: 'nowrap',
}) as typeof Button
