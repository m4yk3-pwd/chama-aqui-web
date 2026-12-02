import { Button, IconButton } from '@mui/material'
import { styled } from '@mui/material/styles'
import { Link, NavLink } from 'react-router'

export const Pagina = styled('div')(({ theme }) => ({
  minHeight: '100vh',
  display: 'flex',
  flexDirection: 'column',
  backgroundColor: theme.palette.background.default,
}))

export const Cabecalho = styled('header')(({ theme }) => ({
  position: 'sticky',
  top: 0,
  zIndex: theme.zIndex.appBar,
  backgroundColor: theme.palette.background.paper,
  borderBottom: `1px solid ${theme.palette.divider}`,
}))

export const ConteudoCabecalho = styled('div')(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  gap: theme.spacing(theme.space.md),
  maxWidth: theme.sizes.containerMaxWidth,
  minHeight: theme.sizes.headerHeight,
  margin: '0 auto',
  padding: theme.spacing(0, theme.space.md),
  [theme.breakpoints.up('md')]: {
    gap: theme.spacing(theme.space.xl),
    padding: theme.spacing(0, theme.space.lg),
  },
}))

export const LinkLogo = styled(Link)({
  display: 'flex',
  flexShrink: 0,
})

export const Logo = styled('img')(({ theme }) => ({
  width: theme.sizes.logoCabecalhoWidth,
  height: 'auto',
}))

export const Navegacao = styled('nav')(({ theme }) => ({
  display: 'none',
  [theme.breakpoints.up('md')]: {
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing(theme.space.lg),
  },
}))

export const LinkNavegacao = styled(NavLink)(({ theme }) => ({
  ...theme.typography.body2,
  color: theme.palette.text.primary,
  textDecoration: 'none',
  paddingBlock: theme.spacing(theme.space.xs),
  borderBottom: '2px solid transparent',
  '&:hover, &:focus-visible': {
    color: theme.palette.primary.main,
  },
  '&.active': {
    color: theme.palette.primary.main,
    fontWeight: theme.fontWeights.semibold,
    borderBottomColor: theme.palette.primary.main,
  },
}))

export const AreaConta = styled('div')(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  gap: theme.spacing(theme.space.xs),
  marginLeft: 'auto',
}))

export const BotaoBuscaMobile = styled(IconButton)(({ theme }) => ({
  color: theme.palette.text.primary,
  [theme.breakpoints.up('md')]: {
    display: 'none',
  },
})) as typeof IconButton

export const AcoesVisitante = styled('div')(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  gap: theme.spacing(theme.space.xs),
}))

export const BotaoCadastrar = styled(Button)(({ theme }) => ({
  [theme.breakpoints.down('sm')]: {
    display: 'none',
  },
})) as typeof Button

export const Conteudo = styled('main')({
  flex: 1,
  display: 'flex',
  flexDirection: 'column',
})
