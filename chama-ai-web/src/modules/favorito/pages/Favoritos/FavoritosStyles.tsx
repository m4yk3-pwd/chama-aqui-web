import { Typography } from '@mui/material'
import { styled } from '@mui/material/styles'

export const Pagina = styled('div')(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  gap: theme.spacing(theme.space.md),
  width: '100%',
  maxWidth: theme.sizes.containerMaxWidth,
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

export const Titulo = styled(Typography)(({ theme }) => ({
  color: theme.palette.secondary.main,
})) as typeof Typography

export const Contagem = styled(Typography)(({ theme }) => ({
  color: theme.palette.text.secondary,
}))

export const Conteudo = styled('section', {
  shouldForwardProp: (propriedade) => propriedade !== 'carregando',
})<{ carregando: boolean }>(({ theme, carregando }) => ({
  display: 'flex',
  flexDirection: 'column',
  gap: theme.spacing(theme.space.md),
  opacity: carregando ? theme.palette.action.disabledOpacity : 1,
  transition: theme.transitions.create('opacity'),
}))
