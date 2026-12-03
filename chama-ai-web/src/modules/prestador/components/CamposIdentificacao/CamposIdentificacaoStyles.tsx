import { styled } from '@mui/material/styles'

export const Campos = styled('div')(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  gap: theme.spacing(theme.space.md),
}))

export const CampoExperiencia = styled('div')(({ theme }) => ({
  [theme.breakpoints.up('sm')]: {
    maxWidth: theme.sizes.formularioWidth,
  },
}))
