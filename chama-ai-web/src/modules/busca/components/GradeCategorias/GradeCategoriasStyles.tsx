import { Typography } from '@mui/material'
import { styled } from '@mui/material/styles'
import { Link } from 'react-router'

export const Lista = styled('ul')(({ theme }) => ({
  listStyle: 'none',
  margin: 0,
  padding: 0,
  display: 'grid',
  gridTemplateColumns: `repeat(auto-fill, minmax(${theme.sizes.cardCategoriaMinWidth}px, 1fr))`,
  gap: theme.spacing(theme.space.sm),
}))

export const Item = styled('li')({
  display: 'flex',
})

export const LinkCategoria = styled(Link)(({ theme }) => ({
  flex: 1,
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  gap: theme.spacing(theme.space.xs),
  padding: theme.spacing(theme.space.md, theme.space.sm),
  textAlign: 'center',
  textDecoration: 'none',
  color: theme.palette.text.primary,
  backgroundColor: theme.palette.background.paper,
  border: `1px solid ${theme.palette.divider}`,
  borderRadius: theme.radius.lg,
  transition: theme.transitions.create(['border-color', 'box-shadow']),
  '&:hover, &:focus-visible': {
    borderColor: theme.palette.primary.light,
    boxShadow: theme.elevation.md,
  },
}))

export const FundoIcone = styled('span')(({ theme }) => ({
  display: 'inline-flex',
  color: theme.palette.primary.main,
}))

export const NomeCategoria = styled(Typography)(({ theme }) => ({
  fontWeight: theme.fontWeights.medium,
})) as typeof Typography
