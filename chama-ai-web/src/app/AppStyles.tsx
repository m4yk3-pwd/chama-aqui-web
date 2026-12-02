import { Typography } from '@mui/material'
import { styled } from '@mui/material/styles'

export const Page = styled('main')(({ theme }) => ({
  maxWidth: theme.sizes.containerMaxWidth,
  margin: '0 auto',
  padding: theme.spacing(theme.space.xl, theme.space.md),
  display: 'flex',
  flexDirection: 'column',
  gap: theme.spacing(theme.space.lg),
}))

export const Logo = styled('img')(({ theme }) => ({
  width: theme.sizes.logoWidth,
  height: 'auto',
}))

export const Row = styled('div')(({ theme }) => ({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  gap: theme.spacing(theme.space.sm),
}))

export const Highlight = styled(Typography)(({ theme }) => ({
  color: theme.palette.accent.main,
}))
