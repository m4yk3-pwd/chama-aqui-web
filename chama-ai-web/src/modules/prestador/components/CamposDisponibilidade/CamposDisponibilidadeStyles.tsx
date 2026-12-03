import { styled } from '@mui/material/styles'

export const LinhaHorario = styled('div')(({ theme }) => ({
  display: 'grid',
  gridTemplateColumns: '1fr 1fr',
  gap: theme.spacing(theme.space.sm),
  alignItems: 'start',
  '& > :first-of-type': {
    gridColumn: '1 / -1',
  },
  [theme.breakpoints.up('sm')]: {
    gridTemplateColumns: '2fr 1fr 1fr',
    '& > :first-of-type': {
      gridColumn: 'auto',
    },
  },
}))
