import { Typography } from '@mui/material'
import { styled } from '@mui/material/styles'

export const Grupo = styled('fieldset')(({ theme }) => ({
  margin: 0,
  padding: 0,
  border: 'none',
  minWidth: 0,
  display: 'flex',
  flexDirection: 'column',
  gap: theme.spacing(theme.space.xs),
}))

export const Legenda = styled('legend')(({ theme }) => ({
  ...theme.typography.subtitle2,
  padding: 0,
  marginBottom: theme.spacing(theme.space.xs),
  color: theme.palette.text.primary,
}))

export const Opcoes = styled('div')(({ theme }) => ({
  display: 'grid',
  gridTemplateColumns: '1fr 1fr',
  gap: theme.spacing(theme.space.sm),
}))

export const Opcao = styled('label', {
  shouldForwardProp: (prop) => prop !== 'selecionada',
})<{ selecionada: boolean }>(({ theme, selecionada }) => ({
  display: 'flex',
  flexDirection: 'column',
  gap: theme.spacing(theme.space.xxs),
  padding: theme.spacing(theme.space.sm),
  borderRadius: theme.radius.lg,
  border: `1.5px solid ${selecionada ? theme.palette.primary.main : theme.palette.divider}`,
  backgroundColor: selecionada ? theme.palette.background.subtle : theme.palette.background.paper,
  color: selecionada ? theme.palette.primary.main : theme.palette.text.secondary,
  cursor: 'pointer',
  transition: theme.transitions.create(['border-color', 'background-color']),
  '&:hover': {
    borderColor: theme.palette.primary.light,
  },
  '&:focus-within': {
    outline: `2px solid ${theme.palette.primary.main}`,
    outlineOffset: 2,
  },
}))

export const EntradaOculta = styled('input')({
  position: 'absolute',
  width: 1,
  height: 1,
  margin: -1,
  padding: 0,
  overflow: 'hidden',
  clip: 'rect(0 0 0 0)',
  border: 0,
})

export const TituloOpcao = styled(Typography)(({ theme }) => ({
  color: theme.palette.text.primary,
  fontWeight: theme.fontWeights.semibold,
}))

export const DescricaoOpcao = styled(Typography)(({ theme }) => ({
  color: theme.palette.text.secondary,
}))
