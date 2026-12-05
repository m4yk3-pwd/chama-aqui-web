import { Typography } from '@mui/material'
import { alpha, styled } from '@mui/material/styles'
import { Link } from 'react-router'
import ilustracaoBairro from '../../../../assets/brand/ChamaAqui_bairro_por_do_sol.svg'

export const Hero = styled('section')(({ theme }) => {
  const sombra = theme.palette.secondary.dark
  return {
    backgroundColor: sombra,
    backgroundImage: `linear-gradient(180deg, ${alpha(sombra, 0.6)} 0%, ${alpha(sombra, 0.4)} 50%, ${alpha(sombra, 0)} 75%), url(${ilustracaoBairro})`,
    backgroundSize: `100% 100%, auto ${theme.sizes.alturaIlustracaoHero}px`,
    backgroundPosition: '0 0, 62% bottom',
    backgroundRepeat: 'no-repeat',
    color: theme.palette.secondary.contrastText,
    [theme.breakpoints.up('md')]: {
      backgroundImage: `linear-gradient(90deg, ${alpha(sombra, 0.9)} 0%, ${alpha(sombra, 0.55)} 30%, ${alpha(sombra, 0)} 55%), url(${ilustracaoBairro})`,
      backgroundSize: 'cover',
      backgroundPosition: 'center bottom',
    },
  }
})

export const ConteudoHero = styled('div')(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  gap: theme.spacing(theme.space.md),
  maxWidth: theme.sizes.containerMaxWidth,
  margin: '0 auto',
  padding: theme.spacing(theme.space.xl, theme.space.md),
  paddingBottom: theme.sizes.respiroIlustracaoHero,
  [theme.breakpoints.up('md')]: {
    padding: theme.spacing(theme.space.xxxl, theme.space.lg),
    paddingBottom: theme.sizes.respiroIlustracaoHeroDesktop,
  },
}))

export const TituloHero = styled(Typography)(({ theme }) => ({
  color: theme.palette.secondary.contrastText,
}))

export const SubtituloHero = styled(Typography)(({ theme }) => ({
  color: alpha(theme.palette.secondary.contrastText, 0.85),
}))

export const Diferenciais = styled('ul')(({ theme }) => ({
  listStyle: 'none',
  margin: 0,
  padding: 0,
  display: 'flex',
  flexWrap: 'wrap',
  gap: theme.spacing(theme.space.xs, theme.space.lg),
}))

export const Diferencial = styled(Typography)(({ theme }) => ({
  display: 'inline-flex',
  alignItems: 'center',
  gap: theme.spacing(theme.space.xs),
  fontWeight: theme.fontWeights.medium,
  color: theme.palette.secondary.contrastText,
  '& svg': {
    color: theme.palette.accent.main,
  },
})) as typeof Typography

export const Secao = styled('section')(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  gap: theme.spacing(theme.space.md),
  width: '100%',
  maxWidth: theme.sizes.containerMaxWidth,
  margin: '0 auto',
  padding: theme.spacing(theme.space.lg, theme.space.md),
  [theme.breakpoints.up('md')]: {
    padding: theme.spacing(theme.space.xl, theme.space.lg),
  },
}))

export const CabecalhoSecao = styled('div')(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: theme.spacing(theme.space.md),
}))

export const TituloSecao = styled(Typography)(({ theme }) => ({
  color: theme.palette.secondary.main,
})) as typeof Typography

export const LinkVerTodos = styled(Link)(({ theme }) => ({
  ...theme.typography.body2,
  display: 'inline-flex',
  alignItems: 'center',
  gap: theme.spacing(theme.space.xxs),
  color: theme.palette.primary.main,
  fontWeight: theme.fontWeights.semibold,
  textDecoration: 'none',
  '&:hover, &:focus-visible': {
    textDecoration: 'underline',
  },
}))
