import { Typography } from '@mui/material'
import { styled } from '@mui/material/styles'

export const IdentificacaoConta = styled('li')(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  padding: theme.spacing(theme.space.xs, theme.space.md, theme.space.sm),
  marginBottom: theme.spacing(theme.space.xs),
  borderBottom: `1px solid ${theme.palette.divider}`,
  maxWidth: theme.sizes.formularioWidth,
}))

export const NomeConta = styled(Typography)(({ theme }) => ({
  color: theme.palette.text.primary,
  overflowWrap: 'anywhere',
}))

export const EmailConta = styled(Typography)(({ theme }) => ({
  color: theme.palette.text.secondary,
  overflowWrap: 'anywhere',
}))
