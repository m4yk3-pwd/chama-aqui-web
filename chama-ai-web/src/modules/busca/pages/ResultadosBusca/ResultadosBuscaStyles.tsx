import { Typography } from '@mui/material'
import { styled } from '@mui/material/styles'

export const TopoBusca = styled('div')(({ theme }) => ({
  width: '100%',
  maxWidth: theme.sizes.containerMaxWidth,
  margin: '0 auto',
  padding: theme.spacing(theme.space.md, theme.space.md, 0),
  [theme.breakpoints.up('md')]: {
    padding: theme.spacing(theme.space.lg, theme.space.lg, 0),
  },
}))

export const Corpo = styled('div')(({ theme }) => ({
  display: 'grid',
  gridTemplateColumns: 'minmax(0, 1fr)',
  gap: theme.spacing(theme.space.lg),
  width: '100%',
  maxWidth: theme.sizes.containerMaxWidth,
  margin: '0 auto',
  padding: theme.spacing(theme.space.lg, theme.space.md),
  [theme.breakpoints.up('md')]: {
    gridTemplateColumns: `${theme.sizes.filtrosWidth}px minmax(0, 1fr)`,
    alignItems: 'start',
    padding: theme.spacing(theme.space.lg),
  },
}))

export const PainelFiltros = styled('aside')(({ theme }) => ({
  position: 'sticky',
  top: `calc(${theme.sizes.headerHeight}px + ${theme.spacing(theme.space.md)})`,
  display: 'flex',
  flexDirection: 'column',
  gap: theme.spacing(theme.space.md),
  padding: theme.spacing(theme.space.md),
  backgroundColor: theme.palette.background.paper,
  border: `1px solid ${theme.palette.divider}`,
  borderRadius: theme.radius.xl,
}))

export const AreaResultados = styled('section')(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  gap: theme.spacing(theme.space.md),
  minWidth: 0,
}))

export const CabecalhoResultados = styled('div')(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  gap: theme.spacing(theme.space.md),
  [theme.breakpoints.up('md')]: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
  },
}))

export const TituloResultados = styled(Typography)(({ theme }) => ({
  color: theme.palette.secondary.main,
  overflowWrap: 'anywhere',
})) as typeof Typography

export const Contagem = styled(Typography)(({ theme }) => ({
  color: theme.palette.text.secondary,
}))

export const AcoesResultados = styled('div')(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  gap: theme.spacing(theme.space.sm),
  '& > button': {
    flexShrink: 0,
    whiteSpace: 'nowrap',
  },
}))

export const Resultados = styled('div', {
  shouldForwardProp: (propriedade) => propriedade !== 'carregando',
})<{ carregando: boolean }>(({ theme, carregando }) => ({
  display: 'flex',
  flexDirection: 'column',
  gap: theme.spacing(theme.space.md),
  opacity: carregando ? theme.palette.action.disabledOpacity : 1,
  transition: theme.transitions.create('opacity'),
}))

export const ConteudoGaveta = styled('div')(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  gap: theme.spacing(theme.space.md),
  padding: theme.spacing(theme.space.md, theme.space.md, theme.space.lg),
}))

export const CabecalhoGaveta = styled('div')({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
})
