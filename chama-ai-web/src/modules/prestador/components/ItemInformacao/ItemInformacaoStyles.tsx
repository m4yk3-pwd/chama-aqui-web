import { styled } from '@mui/material/styles'

export const Informacao = styled('div')(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  gap: theme.spacing(theme.space.xxs),
  [theme.breakpoints.up('sm')]: {
    display: 'grid',
    gridTemplateColumns: `${theme.sizes.rotuloInformacaoWidth}px minmax(0, 1fr)`,
    gap: theme.spacing(theme.space.md),
  },
}))

export const RotuloInformacao = styled('dt')(({ theme }) => ({
  ...theme.typography.subtitle2,
  display: 'inline-flex',
  alignItems: 'center',
  alignSelf: 'flex-start',
  gap: theme.spacing(theme.space.xs),
  color: theme.palette.text.primary,
}))

export const ValorInformacao = styled('dd')(({ theme }) => ({
  ...theme.typography.body2,
  margin: 0,
  display: 'flex',
  flexDirection: 'column',
  gap: theme.spacing(theme.space.xxs),
  color: theme.palette.text.secondary,
}))
