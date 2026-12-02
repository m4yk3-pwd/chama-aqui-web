import { styled } from '@mui/material/styles'

export const Formulario = styled('form')(({ theme }) => ({
  display: 'grid',
  gridTemplateColumns: '1fr',
  gap: theme.spacing(theme.space.sm),
  alignItems: 'start',
  width: '100%',
  padding: theme.spacing(theme.space.md),
  backgroundColor: theme.palette.background.paper,
  borderRadius: theme.radius.xl,
  boxShadow: theme.elevation.md,
  [theme.breakpoints.up('md')]: {
    gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1fr) auto',
    padding: theme.spacing(theme.space.sm),
  },
}))
