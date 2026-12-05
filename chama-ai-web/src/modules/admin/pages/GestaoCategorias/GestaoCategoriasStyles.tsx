import { Typography } from '@mui/material'
import { styled } from '@mui/material/styles'

export const Conteudo = styled('div')(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  gap: theme.spacing(theme.space.md),
}))

export const Topo = styled('div')(({ theme }) => ({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: theme.spacing(theme.space.sm),
}))

export const Resumo = styled(Typography)(({ theme }) => ({
  color: theme.palette.text.secondary,
}))

export const Lista = styled('ul', {
  shouldForwardProp: (propriedade) => propriedade !== 'esmaecida',
})<{ esmaecida: boolean }>(({ theme, esmaecida }) => ({
  listStyle: 'none',
  margin: 0,
  padding: 0,
  display: 'flex',
  flexDirection: 'column',
  gap: theme.spacing(theme.space.sm),
  opacity: esmaecida ? theme.palette.action.disabledOpacity : 1,
  transition: theme.transitions.create('opacity'),
}))

export const Descricao = styled(Typography)(({ theme }) => ({
  color: theme.palette.text.primary,
  whiteSpace: 'pre-line',
}))
