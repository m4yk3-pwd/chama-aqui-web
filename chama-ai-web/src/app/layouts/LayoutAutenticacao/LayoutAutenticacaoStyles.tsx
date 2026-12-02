import { Typography } from '@mui/material'
import { alpha, styled } from '@mui/material/styles'
import { Link } from 'react-router'

export const Pagina = styled('div')(({ theme }) => ({
  minHeight: '100vh',
  display: 'grid',
  backgroundColor: theme.palette.background.default,
  [theme.breakpoints.up('md')]: {
    gridTemplateColumns: '1fr 1fr',
  },
}))

export const PainelMarca = styled('aside')(({ theme }) => ({
  display: 'none',
  [theme.breakpoints.up('md')]: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    gap: theme.spacing(theme.space.xl),
    padding: theme.spacing(theme.space.xxl),
    backgroundColor: theme.palette.background.dark,
    color: theme.palette.secondary.contrastText,
  },
}))

export const LogoMarca = styled('img')(({ theme }) => ({
  width: theme.sizes.logoWidth,
  height: 'auto',
}))

export const Chamada = styled('div')(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  gap: theme.spacing(theme.space.md),
  maxWidth: theme.sizes.formularioWidth,
}))

export const TituloMarca = styled(Typography)(({ theme }) => ({
  color: theme.palette.secondary.contrastText,
}))

export const TextoMarca = styled(Typography)(({ theme }) => ({
  color: alpha(theme.palette.secondary.contrastText, 0.8),
}))

export const Assinatura = styled(Typography)(({ theme }) => ({
  color: theme.palette.accent.main,
}))

export const AreaFormulario = styled('main')(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  gap: theme.spacing(theme.space.lg),
  padding: theme.spacing(theme.space.lg, theme.space.md),
}))

export const LinkLogoMobile = styled(Link)(({ theme }) => ({
  display: 'flex',
  [theme.breakpoints.up('md')]: {
    display: 'none',
  },
}))

export const LogoMobile = styled('img')(({ theme }) => ({
  width: theme.sizes.logoCabecalhoWidth,
  height: 'auto',
}))

export const Cartao = styled('section')(({ theme }) => ({
  width: '100%',
  maxWidth: theme.sizes.formularioWidth,
  padding: theme.spacing(theme.space.lg, theme.space.md),
  backgroundColor: theme.palette.background.paper,
  border: `1px solid ${theme.palette.divider}`,
  borderRadius: theme.radius.xl,
  boxShadow: theme.elevation.md,
  [theme.breakpoints.up('sm')]: {
    padding: theme.spacing(theme.space.xl),
  },
}))
