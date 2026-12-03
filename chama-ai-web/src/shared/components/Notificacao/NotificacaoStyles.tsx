import { Alert } from '@mui/material'
import { styled } from '@mui/material/styles'

export const Aviso = styled(Alert)(({ theme }) => ({
  width: '100%',
  alignItems: 'center',
  borderRadius: theme.radius.lg,
  boxShadow: theme.elevation.lg,
  [theme.breakpoints.up('sm')]: {
    minWidth: theme.sizes.formularioWidth,
  },
}))
