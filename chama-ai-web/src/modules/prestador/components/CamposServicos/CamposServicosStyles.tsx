import { styled } from '@mui/material/styles'

export const LinhaPreco = styled('div')(({ theme }) => ({
  display: 'grid',
  gridTemplateColumns: '1fr',
  gap: theme.spacing(theme.space.md),
  alignItems: 'start',
  [theme.breakpoints.up('sm')]: {
    gridTemplateColumns: '1fr 1fr',
  },
}))
