import { DialogActions, DialogContent, Typography } from '@mui/material'
import { styled } from '@mui/material/styles'

export const Formulario = styled('form')({
  display: 'flex',
  flexDirection: 'column',
  minHeight: 0,
  flex: 1,
})

export const Cabecalho = styled('div')(({ theme }) => ({
  display: 'flex',
  alignItems: 'flex-start',
  justifyContent: 'space-between',
  gap: theme.spacing(theme.space.sm),
  padding: theme.spacing(theme.space.md, theme.space.md, theme.space.xs, theme.space.lg),
}))

export const Titulos = styled('div')(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  gap: theme.spacing(theme.space.xxs),
  minWidth: 0,
  paddingTop: theme.spacing(theme.space.xs),
}))

export const Titulo = styled(Typography)(({ theme }) => ({
  color: theme.palette.secondary.main,
})) as typeof Typography

export const Subtitulo = styled(Typography)(({ theme }) => ({
  color: theme.palette.text.secondary,
  overflowWrap: 'anywhere',
}))

export const Campos = styled(DialogContent)(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  gap: theme.spacing(theme.space.md),
  '&&': {
    paddingTop: theme.spacing(theme.space.xs),
  },
}))

export const AvisoWhatsapp = styled(Typography)(({ theme }) => ({
  display: 'flex',
  alignItems: 'flex-start',
  gap: theme.spacing(theme.space.xs),
  color: theme.palette.text.secondary,
  '& > svg': {
    flexShrink: 0,
    color: theme.palette.success.main,
  },
}))

export const Acoes = styled(DialogActions)(({ theme }) => ({
  gap: theme.spacing(theme.space.xs),
  padding: theme.spacing(theme.space.md, theme.space.lg, theme.space.lg),
  [theme.breakpoints.down('sm')]: {
    flexDirection: 'column-reverse',
    alignItems: 'stretch',
    '& > :not(style) ~ :not(style)': {
      marginLeft: 0,
    },
  },
}))

export const Confirmacao = styled(DialogContent)(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'stretch',
  gap: theme.spacing(theme.space.md),
}))

export const OutrosContatos = styled('section')(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  gap: theme.spacing(theme.space.sm),
  padding: theme.spacing(theme.space.md),
  backgroundColor: theme.palette.background.default,
  borderRadius: theme.radius.lg,
}))
