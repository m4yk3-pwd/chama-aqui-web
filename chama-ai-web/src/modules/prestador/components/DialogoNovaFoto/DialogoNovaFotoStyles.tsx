import { styled } from '@mui/material/styles'

export const Previa = styled('img')(({ theme }) => ({
  display: 'block',
  width: '100%',
  maxHeight: theme.sizes.previaFotoMaxHeight,
  objectFit: 'contain',
  borderRadius: theme.radius.lg,
  backgroundColor: theme.palette.background.subtle,
}))
