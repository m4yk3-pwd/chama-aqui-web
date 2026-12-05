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
  gap: theme.spacing(theme.space.xs),
  padding: theme.spacing(theme.space.md),
  backgroundColor: theme.palette.background.paper,
  border: `1px solid ${theme.palette.divider}`,
  borderRadius: theme.radius.lg,
}))

export const Cabecalho = styled('div')(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  gap: theme.spacing(theme.space.sm),
}))

export const Identificacao = styled('div')({
  display: 'flex',
  flexDirection: 'column',
  minWidth: 0,
})

export const Autor = styled(Typography)(({ theme }) => ({
  color: theme.palette.text.primary,
})) as typeof Typography

export const LinhaNota = styled('div')(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  gap: theme.spacing(theme.space.xs),
}))

export const DataAvaliacao = styled(Typography)(({ theme }) => ({
  color: theme.palette.text.secondary,
})) as typeof Typography

export const Servico = styled(Typography)(({ theme }) => ({
  alignSelf: 'flex-start',
  padding: theme.spacing(0, theme.space.xs),
  borderRadius: theme.radius.pill,
  backgroundColor: theme.palette.status.verificado.bg,
  color: theme.palette.status.verificado.main,
}))

export const Comentario = styled(Typography)(({ theme }) => ({
  color: theme.palette.text.primary,
  whiteSpace: 'pre-line',
  overflowWrap: 'anywhere',
}))

export const AcoesAvaliacao = styled('div')(({ theme }) => ({
  display: 'flex',
  justifyContent: 'flex-end',
  paddingTop: theme.spacing(theme.space.xs),
  borderTop: `1px solid ${theme.palette.divider}`,
}))
