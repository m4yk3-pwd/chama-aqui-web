import { Typography } from '@mui/material'
import { styled } from '@mui/material/styles'
import { Link } from 'react-router'

export const Cabecalho = styled('header')(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: theme.spacing(theme.space.md),
  minHeight: theme.sizes.headerHeight,
  padding: theme.spacing(0, theme.space.md),
  backgroundColor: theme.palette.background.paper,
  borderBottom: `1px solid ${theme.palette.divider}`,
}))

export const LinkLogo = styled(Link)({
  display: 'flex',
})

export const Logo = styled('img')(({ theme }) => ({
  width: theme.sizes.logoCabecalhoWidth,
  height: 'auto',
}))

export const Acoes = styled('nav')(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  gap: theme.spacing(theme.space.xs),
}))

export const EmailUsuario = styled(Typography)(({ theme }) => ({
  color: theme.palette.text.secondary,
  [theme.breakpoints.down('sm')]: {
    display: 'none',
  },
}))

export const Conteudo = styled('main')(({ theme }) => ({
  maxWidth: theme.sizes.containerMaxWidth,
  margin: '0 auto',
  padding: theme.spacing(theme.space.xl, theme.space.md),
  display: 'flex',
  flexDirection: 'column',
  gap: theme.spacing(theme.space.sm),
}))
