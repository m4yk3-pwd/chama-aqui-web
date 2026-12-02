import { Typography } from '@mui/material'
import { styled } from '@mui/material/styles'

export const Conteudo = styled('section')(({ theme }) => ({
  width: '100%',
  maxWidth: theme.sizes.containerMaxWidth,
  margin: '0 auto',
  padding: theme.spacing(theme.space.xl, theme.space.md),
  display: 'flex',
  flexDirection: 'column',
  gap: theme.spacing(theme.space.sm),
}))

export const Subtitulo = styled(Typography)(({ theme }) => ({
  color: theme.palette.text.secondary,
}))
