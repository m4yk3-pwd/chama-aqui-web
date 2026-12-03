import { Typography } from '@mui/material'
import { styled } from '@mui/material/styles'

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

export const OutrosContatos = styled('section')(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  gap: theme.spacing(theme.space.sm),
  padding: theme.spacing(theme.space.md),
  backgroundColor: theme.palette.background.default,
  borderRadius: theme.radius.lg,
}))
