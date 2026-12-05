import { styled } from '@mui/material/styles'

export const Marcador = styled('span')(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  flexShrink: 0,
  width: theme.sizes.avatar.md,
  height: theme.sizes.avatar.md,
  borderRadius: theme.radius.lg,
  backgroundColor: theme.palette.background.subtle,
  color: theme.palette.primary.main,
}))
