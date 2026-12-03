import { styled } from '@mui/material/styles'

export const LinhaContato = styled('div')(({ theme }) => ({
  display: 'grid',
  gridTemplateColumns: '1fr',
  gap: theme.spacing(theme.space.sm),
  alignItems: 'start',
  [theme.breakpoints.up('sm')]: {
    gridTemplateColumns: `${theme.sizes.campoTipoContatoWidth}px 1fr`,
  },
}))
